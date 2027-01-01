//! 复核本目录生成的子句和二进制 DRAT 轨迹。只依赖 Rust 标准库。
//! 用 rustc -O trace.rs 编译，随后把一个或多个 .cnf 路径作为参数。
//! 可在路径前加 --jobs 4。并行模式把同一证明读到内存，不会只检查部分推导。
use std::collections::HashMap;
use std::env;
use std::fs::File;
use std::io::{BufRead, BufReader, Read};
use std::path::Path;
use std::thread;
type Lit = usize;
type Clause = Vec<Lit>;

struct Database {
    clauses: Vec<Clause>,
    index: HashMap<Clause, Vec<usize>>,
    units: Vec<usize>,
    watches: Vec<Vec<usize>>,
    assigned: Vec<bool>,
    queue: Clause,
    empty: usize,
}

impl Database {
    fn new() -> Self {
        Self {
            clauses: Vec::new(),
            index: HashMap::new(),
            units: Vec::new(),
            watches: Vec::new(),
            assigned: Vec::new(),
            queue: Vec::new(),
            empty: 0,
        }
    }
    fn reserve_lits(&mut self, c: &[Lit]) {
        if let Some(&x) = c.iter().max() {
            let size = (x | 1) + 1;
            if self.watches.len() < size {
                self.watches.resize_with(size, Vec::new);
                self.assigned.resize(size, false);
            }
        }
    }
    fn insert(&mut self, c: Clause) {
        let i = self.clauses.len();
        self.reserve_lits(&c);
        match c.len() {
            0 => self.empty += 1,
            1 => self.units.push(i),
            _ => {
                self.watches[c[0]].push(i);
                self.watches[c[1]].push(i);
            }
        }
        self.index.entry(c.clone()).or_default().push(i);
        self.clauses.push(c);
    }
    fn remove(&mut self, c: &[Lit]) {
        if let Some(bucket) = self.index.get_mut(c) {
            let i = bucket.pop().unwrap();
            if bucket.is_empty() {
                self.index.remove(c);
            }
            if c.is_empty() {
                self.empty -= 1;
            }
            // 单元表和监视表用到此项时会略过已经删除的子句。
            self.clauses[i] = Vec::new();
        }
    }
    #[inline]
    fn assign(&mut self, x: Lit) -> bool {
        if self.assigned[x ^ 1] {
            return false;
        }
        if !self.assigned[x] {
            self.assigned[x] = true;
            self.queue.push(x);
        }
        true
    }
    // 只推演单元子句。从未赋值状态开始，发现矛盾时立即返回。
    fn conflict(&mut self, c: &[Lit]) -> bool {
        if self.empty > 0 {
            return true;
        }
        for &x in c {
            if !self.assign(x ^ 1) {
                return true;
            }
        }
        for j in 0..self.units.len() {
            let i = self.units[j];
            if !self.clauses[i].is_empty() && !self.assign(self.clauses[i][0]) {
                return true;
            }
        }
        let mut cursor = 0;
        while cursor < self.queue.len() {
            let x = self.queue[cursor] ^ 1;
            cursor += 1;
            let mut j = 0;
            while j < self.watches[x].len() {
                let i = self.watches[x][j];
                let w = &mut self.clauses[i];
                if w.is_empty() {
                    self.watches[x].swap_remove(j);
                    continue;
                }
                if w[1] == x {
                    w.swap(0, 1);
                }
                assert_eq!(w[0], x, "监视位置不符");
                let other = w[1];
                if !self.assigned[other] {
                    let assigned = &self.assigned;
                    if let Some(t) = (2..w.len()).find(|&t| !assigned[w[t] ^ 1]) {
                        w.swap(0, t);
                        self.watches[w[0]].push(i);
                        self.watches[x].swap_remove(j);
                        continue;
                    }
                    if !self.assign(other) {
                        return true;
                    }
                }
                j += 1;
            }
        }
        false
    }
    fn rup(&mut self, c: &[Lit]) -> bool {
        let ok = self.conflict(c);
        for x in self.queue.drain(..) {
            self.assigned[x] = false;
        }
        ok
    }
    fn rat(&mut self, c: &[Lit], pivot: Lit) -> bool {
        // 只有在单元传播没有直接给出矛盾时才使用这一分支。
        for i in 0..self.clauses.len() {
            let old = &self.clauses[i];
            if old.contains(&(pivot ^ 1)) {
                let mut test = c.to_vec();
                test.extend(old.iter().filter(|&&x| x != pivot ^ 1));
                if !self.rup(&test) {
                    return false;
                }
            }
        }
        true
    }
}

// 去重，永真子句从头到尾都可忽略。
fn normalize(c: &mut Clause) -> bool {
    c.sort_unstable();
    c.dedup();
    c.windows(2).all(|w| w[0] ^ 1 != w[1])
}
fn load(input: &[u8]) -> Database {
    let mut db = Database::new();
    let mut lines = input.lines();
    let header = lines.next().expect("缺少文件头").unwrap();
    let h: Vec<_> = header.split_whitespace().collect();
    assert!(h.len() == 4 && h[0] == "p" && h[1] == "cnf");
    let n = h[2].parse::<usize>().unwrap();
    let m = h[3].parse::<usize>().unwrap();
    for _ in 0..m {
        let line = lines.next().expect("子句缺失").unwrap();
        let mut nums: Vec<_> = line
            .split_whitespace()
            .map(|s| s.parse::<i32>().unwrap())
            .collect();
        assert_eq!(nums.pop(), Some(0));
        let mut c = Vec::new();
        for a in nums {
            let v = a.unsigned_abs() as usize;
            assert!(v > 0 && v <= n);
            c.push(v * 2 + usize::from(a < 0));
        }
        if normalize(&mut c) {
            db.insert(c);
        }
    }
    assert!(lines.next().is_none());
    db
}

// 每个分段都从同一公式按顺序重放前缀。按记录首字节分工，
// 不在本段的前缀记录必由更早的段检查。只有全段合并才能作出结论。
struct Part {
    checked: usize,
    rat: usize,
    finish: Option<usize>,
}
fn segment(
    input: &[u8],
    mut bytes: impl Iterator<Item = u8>,
    lo: usize,
    hi: usize,
    job: usize,
) -> Part {
    let mut db = load(input);
    let (mut pos, mut count, mut checked, mut rat) = (0, 0, 0, 0);
    let mut finish = None;
    while pos < hi {
        let mine = pos >= lo;
        let Some(op) = bytes.next() else {
            break;
        };
        pos += 1;
        let add = match op {
            b'a' => true,
            b'd' => false,
            _ => panic!("未知证明记录"),
        };
        let mut c = Vec::new();
        loop {
            let mut x = 0;
            for t in 0..=4 {
                let b = bytes.next().expect("证明记录被截断");
                pos += 1;
                x |= ((b & 127) as usize) << (7 * t);
                if b < 128 {
                    break;
                }
                assert!(t < 4);
            }
            if x == 0 {
                break;
            }
            assert!(x >= 2 && x <= 10_000_000, "文字编码超出核对范围");
            c.push(x);
        }
        let pivot = c.first().copied();
        if !normalize(&mut c) {
            continue;
        }
        if !add {
            db.remove(&c);
            continue;
        }
        count += 1;
        if mine {
            db.reserve_lits(&c);
            if !db.rup(&c) {
                assert!(
                    db.rat(&c, pivot.expect("空子句未通过单元传播")),
                    "第 {} 条新增子句无法推出",
                    count
                );
                rat += 1;
            }
            checked += 1;
            if job > 0 && (checked == 1 || checked % 500000 == 0) {
                println!(
                    "第 {} 段本段已核对 {} 条，当前总序号 {}",
                    job, checked, count
                );
            }
        }
        if c.is_empty() {
            if mine {
                finish = Some(count);
            }
            break;
        }
        db.insert(c);
        if !mine && count % 1000000 == 0 {
            let mut fresh = Database::new();
            for c in db.clauses.drain(..) {
                if !c.is_empty() {
                    fresh.insert(c);
                }
            }
            db = fresh;
        }
    }
    Part {
        checked,
        rat,
        finish,
    }
}
fn verify(path: &Path, jobs: usize) {
    let input = std::fs::read(path).expect("无法打开公式");
    let proof = path.with_extension("proof");
    let parts = if jobs == 1 {
        let f = BufReader::new(File::open(proof).expect("缺少证明文件"));
        vec![segment(
            &input,
            f.bytes().map(|x| x.unwrap()),
            0,
            usize::MAX,
            0,
        )]
    } else {
        let data = std::fs::read(proof).expect("无法读入证明文件");
        let data = &data[..];
        let input = &input[..];
        thread::scope(|s| {
            let handles: Vec<_> = (0..jobs)
                .map(|i| {
                    s.spawn(move || {
                        segment(
                            input,
                            data.iter().copied(),
                            data.len() * i / jobs,
                            data.len() * (i + 1) / jobs,
                            i + 1,
                        )
                    })
                })
                .collect();
            handles
                .into_iter()
                .map(|h| h.join().expect("分段核对失败"))
                .collect()
        })
    };
    let checked: usize = parts.iter().map(|p| p.checked).sum();
    let rat: usize = parts.iter().map(|p| p.rat).sum();
    let ends: Vec<_> = parts.iter().filter_map(|p| p.finish).collect();
    assert_eq!(ends, vec![checked], "没有推出空子句或各分段核对条数不符");
    println!(
        "{} 已核到空子句，新增 {} 条，其中 RAT {} 条",
        path.display(),
        checked,
        rat
    );
}
fn main() {
    let mut args = env::args_os().skip(1).peekable();
    let jobs = if args.peek().is_some_and(|x| x == "--jobs") {
        args.next();
        args.next()
            .expect("缺少分段数")
            .to_str()
            .unwrap()
            .parse::<usize>()
            .unwrap()
    } else {
        1
    };
    assert!((1..=64).contains(&jobs), "分段数须在一至六十四之间");
    let mut checked = 0;
    for arg in args {
        verify(Path::new(&arg), jobs);
        checked += 1;
    }
    assert!(checked > 0, "请指定至少一个公式文件");
}
