module

public import EpsNetsAnalysis.FiniteBallTables
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Ring

@[expose] public section
namespace EpsNets3D.Transversals.Packed
open FiniteBallTables

-- 一个坐标占 144 位。每位段的最高位表示严格命中，等号落在外面。
def pos (i : ℕ) := 144*i + 143

def pack (p : IntPt3 → ℤ) : List IntPt3 → ℤ
  | [] => 0
  | x :: xs => p x + (2:ℤ)^144 * pack p xs

private theorem nonneg {p : IntPt3 → ℤ} {xs : List IntPt3}
    (h : ∀ x ∈ xs, 0 ≤ p x) : 0 ≤ pack p xs := by
  induction xs with
  | nil => simp [pack]
  | cons x xs ih =>
    exact add_nonneg (h x List.mem_cons_self)
      (mul_nonneg (by decide : (0:ℤ) ≤ 2^144) (ih (fun y my => h y (List.mem_cons_of_mem _ my))))

private theorem read_zero {x y : ℕ} (hx : x < 2^144) :
    (x+2^144*y).testBit 143 = decide (2^143 ≤ x) := by
  have m := Nat.testBit_mod_two_pow (x+2^144*y) 144 143
  rw [Nat.add_mul_mod_self_left, Nat.mod_eq_of_lt hx] at m
  rw [show decide (143 < 144) = true by decide,Bool.true_and] at m
  rw [← m]
  by_cases h : 2^143 ≤ x
  · have e : x/2^143 = 1 := Nat.div_eq_of_lt_le (by omega) (by omega)
    rw [Nat.testBit_eq_decide_div_mod_eq,e,decide_eq_true h]; rfl
  · rw [Nat.testBit_lt_two_pow (not_le.mp h),decide_eq_false h]

theorem digit {p : IntPt3 → ℤ} {xs : List IntPt3} {i : ℕ}
    (h : ∀ x ∈ xs, 0 ≤ p x ∧ p x < 2^144) (hi : i < xs.length) :
    (pack p xs).toNat.testBit (pos i) = decide (2^143 ≤ p (getPt3D xs i)) := by
  induction xs generalizing i with
  | nil => simp at hi
  | cons x xs ih =>
    have h' (y) (m : y ∈ xs) := h y (List.mem_cons_of_mem _ m)
    have rest : 0 ≤ pack p xs := nonneg (fun y m => (h' y m).1)
    have b := h x List.mem_cons_self
    have small : (p x).toNat < 2^144 := by omega
    have sh : (2^144:ℤ).toNat = 2^144 := by decide
    rw [pack,Int.toNat_add b.1 (mul_nonneg (by decide) rest),
      Int.toNat_mul (by decide) rest,sh]
    cases i with
    | zero =>
      rw [show pos 0 = 143 by rfl,read_zero small]
      change decide _ = decide (2^143 ≤ p x)
      simp only [decide_eq_decide]
      omega
    | succ i =>
      rw [show pos (i+1) = pos i+144 by unfold pos; omega,
        Nat.testBit_add,Nat.add_mul_div_left _ _ (by decide : 0 < 2^144),
        Nat.div_eq_of_lt small,zero_add]
      exact ih h' (by simp at hi; exact hi)

def lane (b : ScaledBall3) (p : IntPt3) : ℤ := 2^143 - 1 - ballEval b p

-- 将所有平方距离的一次项和二次项同时相加，每个球只需五个长整数乘积。
def packed (pts : List IntPt3) (b : ScaledBall3) : ℤ :=
  let (d,x,y,z,m) := b
  (2^143-1+m-x*x-y*y-z*z) * pack (fun _ => 1) pts +
    2*d*(x*pack Prod.fst pts + y*pack (fun p => p.2.1) pts +
      z*pack (fun p => p.2.2) pts) - d*d*pack ptNormSq pts

theorem expand (pts : List IntPt3) (b : ScaledBall3) :
    packed pts b = pack (lane b) pts := by
  rcases b with ⟨d,x,y,z,m⟩
  induction pts with
  | nil => simp [packed,pack]
  | cons p ps ih =>
    rw [pack,← ih]
    simp only [packed,pack,lane,ballEval,ptNormSq]
    ring

def smallPoint (p : IntPt3) : Prop :=
  |p.1| ≤ 2^26 ∧ |p.2.1| ≤ 2^26 ∧ |p.2.2| ≤ 2^26

def smallBall (b : ScaledBall3) : Prop :=
  0 < b.1 ∧ b.1 ≤ 2^21 ∧ |b.2.1| ≤ 2^66 ∧
  |b.2.2.1| ≤ 2^66 ∧ |b.2.2.2.1| ≤ 2^66 ∧
  0 < b.2.2.2.2 ∧ b.2.2.2.2 ≤ 2^131

instance (p : IntPt3) : Decidable (smallPoint p) := by unfold smallPoint; infer_instance
instance (b : ScaledBall3) : Decidable (smallBall b) := by unfold smallBall; infer_instance

private theorem square {x y d : ℤ} (a : |x| ≤ 2^26) (b : |y| ≤ 2^66)
    (h : 0 < d) (k : d ≤ 2^21) :
    0 ≤ (d*x-y)*(d*x-y) ∧ (d*x-y)*(d*x-y) ≤ 2^134 := by
  have l : |d*x-y| ≤ 2^67 := by
    have s : |d*x| ≤ (2:ℤ)^21 * 2^26 := by
      rw [abs_mul,abs_of_pos h]
      exact mul_le_mul k a (abs_nonneg _) (by decide)
    have h₁ := abs_le.mp s
    have h₂ := abs_le.mp b
    exact abs_le.mpr (by omega)
  refine ⟨mul_self_nonneg _,?_⟩
  rw [← sq, ← sq_abs]
  exact (pow_le_pow_left₀ (abs_nonneg _) l 2).trans (by decide)

theorem bounds {p : IntPt3} {b : ScaledBall3} (hp : smallPoint p) (hb : smallBall b) :
    0 ≤ lane b p ∧ lane b p < 2^144 := by
  rcases p with ⟨u,v,w⟩
  rcases b with ⟨d,x,y,z,m⟩
  obtain ⟨hu,hv,hw⟩ := hp
  obtain ⟨a,k,hx,hy,hz,lo,hi⟩ := hb
  have f := square hu hx a k
  have g := square hv hy a k
  have h := square hw hz a k
  dsimp only [lane,ballEval] at *
  omega

def flag (i : ℕ) : ℕ := 1 <<< pos i
def signs (pts : List IntPt3) (b : ScaledBall3) :=
  (packed pts b).toNat &&& (pack (fun _ => 2^143) pts).toNat

theorem bit {pts : List IntPt3} {b : ScaledBall3} {i : ℕ}
    (hp : ∀ p ∈ pts, smallPoint p) (hb : smallBall b) (hi : i < pts.length) :
    (signs pts b).testBit (pos i) = inside b (getPt3D pts i) := by
  rw [signs,Nat.testBit_and,expand,digit (fun p m => bounds (hp p m) hb) hi,
    digit (fun _ _ => by decide) hi,decide_eq_true (le_refl ((2:ℤ)^143)),Bool.and_true]
  rcases b with ⟨d,x,y,z,m⟩
  obtain ⟨a,_,_,_,_,k,_⟩ := hb
  suffices ∀ p, decide (2^143 ≤ lane (d,x,y,z,m) p) =
      inside (d,x,y,z,m) p from this _
  rintro ⟨u,v,w⟩
  dsimp only at a k
  apply Bool.eq_iff_iff.mpr
  constructor
  · intro h
    have q := of_decide_eq_true h
    simp only [inside,scaledBallContainsPt,lane,ballEval] at q ⊢
    exact decide_eq_true (by omega)
  · intro h
    simp only [inside,scaledBallContainsPt] at h
    have q := of_decide_eq_true h
    apply decide_eq_true
    simp only [lane,ballEval]
    omega

theorem flag_spec (i j : ℕ) :
    (flag i).testBit (pos j) = true ↔ i = j := by
  rw [flag,Nat.shiftLeft_eq,one_mul,Nat.testBit_two_pow,decide_eq_true_eq]
  unfold pos
  omega

end EpsNets3D.Transversals.Packed
