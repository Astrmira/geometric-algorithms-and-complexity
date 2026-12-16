// 第二套枚举预先指定末字母和唯一可能的例外。每个分支的次数从开始就固定。
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdio>

struct Search {
    int n, length, last, special, free_first;
    std::array<int, 25> total{}, left{}, recent{};
    std::uint64_t visits = 0, solutions = 0;
    int depth_max = 0;

    void visit(int depth, int used, int previous, int forced) {
        ++visits;
        depth_max = std::max(depth_max, depth);
        if (depth == length) {
            ++solutions;
            return;
        }
        int active = 0, past = 0, future = 0;
        for (int i = 0; i < used; ++i) if (left[i]) {
            ++active;
            past += total[i] - left[i];
            future += left[i];
        }
        if (active && (future > 2*active-1+n-used || past > 2*active-1+used-active))
            return;

        // 更早命名且仍待出现的字母，若在当前候选之后出现过，就会迫出五次交替。
        int latest = -1;
        for (int x = 0; x < used+(used<n); ++x) {
            const bool first = x == used;
            if (!first && !left[x]) continue;
            const bool allowed = first || latest < recent[x];
            latest = std::max(latest, recent[x]);
            if (!allowed || previous == x || (forced >= 0 && x != forced)) continue;
            const bool ending = left[x] == 1;
            if (ending && ((x == last) != (depth+1 == length))) continue;
            const bool flank = (first && depth && !(x == special && free_first))
                            || (ending && depth+1 < length && !(x == special && !free_first));
            if (flank && (previous < 0 || !left[previous])) continue;
            const int old = recent[x];
            --left[x];
            recent[x] = depth;
            visit(depth+1, used+first, x, flank ? previous : -1);
            ++left[x];
            recent[x] = old;
        }
    }

    bool run(int count, int base, int extra, std::uint64_t expect) {
        n = count;
        length = base*n+2+extra;
        for (last = 0; last < n; ++last)
            for (special = extra ? 0 : -1; special < (extra ? n : 0); ++special)
                for (free_first = 0; free_first <= extra; ++free_first) {
                    for (int i = 0; i < n; ++i)
                        total[i] = left[i] = base+(i == 0)+(i == last)+(i == special);
                    recent.fill(-1);
                    visit(0, 0, -1, -1);
                }
        std::printf("%d 字母，目标长度 %d，完整路径 %llu，节点数 %llu，最深 %d\n",
                    n, length, static_cast<unsigned long long>(solutions),
                    static_cast<unsigned long long>(visits), depth_max);
        return solutions == expect;
    }
};

int main() {
    return Search{}.run(2,1,0,1) && Search{}.run(3,2,0,1)
        && Search{}.run(4,2,1,2) && Search{}.run(24,5,0,0)
        && Search{}.run(25,5,1,0) ? 0 : 1;
}
