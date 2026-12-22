//! 核对三列十五点在同一条三次有理曲线上的次序障碍。
//! 每一位对应一对查询，按参数升序读入。对称差之外的字母不改状态。

#[derive(Clone, Copy, Default)]
struct State {
    plus: u128,
    minus: u128,
    one: u128,
    two: u128,
    three: u128,
}

fn search(signs: &[(u128, u128); 15], left: u16, s: State, changes: usize,
          counts: &mut [u64; 16]) {
    let d = 15 - left.count_ones() as usize;
    counts[d] += 1;
    assert_ne!(d, 15, "发现未排除的符号序列");
    let mut available = left;
    while available != 0 {
        let i = available.trailing_zeros() as usize;
        available &= available - 1;
        let (a,b) = signs[i];
        let same = (s.plus & a) | (s.minus & b);
        let flip = (s.plus & b) | (s.minus & a);
        // 已交替三次的查询对限制所有剩余字母。分母可以再变号时也须有一种可选方向。
        if (flip & s.three) != 0 && (changes == 2 || (same & s.three) != 0) {
            return;
        }
    }
    let mut available = left;
    while available != 0 {
        let i = available.trailing_zeros() as usize;
        available &= available - 1;
        // 列按首次出现排序；第一次出现的叶子统一记为 u。
        let column = i/5;
        let group = 31u16 << (5*column);
        if column > 0 && left & group == group && left & (group >> 5) == (group >> 5) {
            continue;
        }
        let u = (1 << 3) | (1 << 8) | (1 << 13);
        if i%5 == 4 && left & u == u {continue;}
        let (a,b) = signs[i];
        let remaining = left ^ (1 << i);
        // 所有旧符号均相对于上一个参数处分母的符号记录。变号时翻转整个坐标系。
        for k in 0..=usize::from(d>0 && changes<2) {
            let (p,m) = if k==0 {(s.plus,s.minus)} else {(s.minus,s.plus)};
            let switched = (p & b) | (m & a);
            if switched & s.three != 0 {continue;}
            let next = State {
                plus: (p & !b) | a, minus: (m & !a) | b,
                one: s.one | switched, two: s.two | (s.one & switched),
                three: s.three | (s.two & switched),
            };
            search(signs,remaining,next,changes+k,counts);
        }
    }
}

fn main() {
    let mut tests = Vec::new();
    for i in 0..3 {
        for path in [15u16,23] {tests.push(path << (i*5));}
    }
    for roles in [1u16,2,4,8,16,3,6,12,20] {
        tests.push(roles | (roles<<5) | (roles<<10));
    }
    let mut signs = [(0u128,0u128); 15];
    let mut j = 0;
    for (idx,a) in tests.iter().enumerate() {
        for b in &tests[..idx] {
            for (i,(p,m)) in signs.iter_mut().enumerate() {
                if (a & !b) & (1<<i) != 0 {*p |= 1<<j;}
                if (b & !a) & (1<<i) != 0 {*m |= 1<<j;}
            }
            j+=1;
        }
    }
    assert_eq!(j,105);
    let mut counts = [0;16];
    search(&signs,32767,State::default(),0,&mut counts);
    println!("按前缀长度统计的递归节点数为 {:?}",counts);
    println!("全部参数次序已排除。");
}
