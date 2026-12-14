module

public import EpsNetsAnalysis.Transversals.Remaining.Links

@[expose] public section
namespace EpsNets3D.Transversals.Window

-- 限制表的行号是锚点。不足的行按零补齐，这只会削弱界。
def All (U : ℕ → Bool) (n : ℕ) : List Link → Prop
  | [] => True
  | x :: xs => Good U n x ∧ All U (n+1) xs

def linkAt (xs : List Link) (i : ℕ) : Link := xs[i]?.getD (0,0,0)

def baseline : List Link → ℕ
  | [] => 0
  | x :: xs => x.2.2 ||| baseline xs

theorem at_index {U : ℕ → Bool} {n : ℕ} {xs : List Link} (h : All U n xs) (i : ℕ) :
    Good U (n+i) (linkAt xs i) := by
  induction xs generalizing i n with
  | nil => exact zero _ _
  | cons x xs ih =>
    rw [All] at h
    cases i with
    | zero => exact h.1
    | succ j =>
      rw [show n+(j+1) = n+1+j by omega]
      exact ih h.2 j

theorem base_ok {U : ℕ → Bool} {n : ℕ} {xs : List Link} (h : All U n xs) :
    Clear U (baseline xs) := by
  induction xs generalizing n with
  | nil => exact fun _ _ _ => Nat.zero_testBit _
  | cons x xs ih =>
    rw [All] at h
    exact clear_or h.1.2 (ih h.2)

abbrev State := ℕ × ℕ × ℕ

def OK (U : ℕ → Bool) (s : State) := Free U s.1 ∧ Safe U s.2.1 ∧ Clear U s.2.2
def start (xs : List Link) : State := (0,0,baseline xs)

theorem initial {U : ℕ → Bool} {xs : List Link} (h : All U 0 xs) : OK U (start xs) :=
  ⟨fun _ _ _ => Nat.zero_testBit _,fun _ _ _ _ _ _ => Nat.zero_testBit _,base_ok h⟩

def pick (xs : List Link) (s : State) (i : ℕ) : State :=
  let row := linkAt xs i
  (s.1 ||| ((s.2.1 >>> (135*i)) % 2^135),
   s.2.1 ||| row.1, s.2.2 ||| row.2.1)

theorem positive {U : ℕ → Bool} {xs : List Link} {s : State} (h : All U 0 xs)
    (ok : OK U s) {i : ℕ} (a : i < 135) (u : U i = true) : OK U (pick xs s i) := by
  have hi := at_index h i
  rw [Nat.zero_add] at hi
  obtain ⟨p,q⟩ := hi.1 u
  refine ⟨free_or ok.1 ?_,pairs_or ok.2.1 p,clear_or ok.2.2 q⟩
  intro j l uj
  rw [Nat.testBit_mod_two_pow,decide_eq_true l,Bool.true_and,Nat.testBit_shiftRight]
  exact ok.2.1 i j a l u uj

def deny (s : State) (i j : ℕ) : State :=
  if i = j then (s.1 ||| (1 <<< i),s.2) else
    (s.1,s.2.1 ||| two i j,s.2.2 ||| near i j)

theorem negative {U : ℕ → Bool} {s : State} {i j : ℕ} (ok : OK U s)
    (a : i < 135) (b : j < 135) (n : Apart U i j) : OK U (deny s i j) := by
  unfold deny
  split
  · subst j
    refine ⟨free_or ok.1 ?_,ok.2⟩
    intro k _ u
    have ne : i ≠ k := fun e => n (e.symm ▸ u) (e.symm ▸ u)
    rw [Nat.shiftLeft_eq,Nat.one_mul,Nat.testBit_two_pow,decide_eq_false ne]
  · exact ⟨ok.1,pairs_or ok.2.1 (pair_sound a b n),clear_or ok.2.2 (near_sound n)⟩

inductive Tree where
  | leaf
  | node (i j : ℕ) (yes no : Tree)

-- 只在叶子做动态规划。分裂时分成两个点都被遗漏和至少有一个被选中两种情形。
def replay (xs : List Link) : Tree → State → Bool
  | .leaf, s => decide (scan s.1 s.2.2 135 < 2^3136)
  | .node i j yes no, s =>
    decide (i < 135 ∧ j < 135) &&
      replay xs yes (pick xs (pick xs s i) j) && replay xs no (deny s i j)

theorem check_tree {U : ℕ → Bool} {xs : List Link} (h : All U 0 xs)
    {s : State} (ok : OK U s) (t : Tree) (cert : replay xs t s = true) :
    count U 135 ≤ 48 := by
  induction t generalizing s with
  | leaf =>
    rw [replay] at cert
    exact bound ok.1 ok.2.2 (of_decide_eq_true cert)
  | node i j y n iy ino =>
    rw [replay,Bool.and_eq_true,Bool.and_eq_true,decide_eq_true_eq] at cert
    obtain ⟨⟨⟨li,lj⟩,a⟩,b⟩ := cert
    by_cases e : U i = true ∧ U j = true
    · exact iy (positive h (positive h ok li e.1) lj e.2) a
    · exact ino (negative ok li lj (fun x y => e ⟨x,y⟩)) b

end EpsNets3D.Transversals.Window
