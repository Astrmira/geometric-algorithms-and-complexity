module

public import EpsNetsAnalysis.Transversals.Lines.Labels

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

namespace Lattice

def gap (k m : ℕ) := step m*(2*width k)
def cap (k m : ℕ) := gap k m*(k+1)

theorem gap_pos (k m : ℕ) : 0 < gap k m := by unfold gap step width half;positivity

theorem gap_le (k m : ℕ) : gap k m ≤ cap k m := Nat.le_mul_of_pos_right _ (by omega)

theorem X_le (p : Child k m) : X p ≤ cap k m := by
  exact (Nat.le_succ_of_le p.1.1.isLt.le).trans (Nat.le_mul_of_pos_left _ (gap_pos k m))

theorem Y_lt (T : Finset (Site k)) (p : Child k m) : Y T p < gap k m := by
  have h := Nat.mul_le_mul_left (step m) (Nat.succ_le_of_lt (row_lt T p.1))
  rw [Nat.mul_succ] at h
  unfold Y gap step at *
  omega

theorem cap_bound (h : 0 < k) (m : ℕ) : cap k m ≤ 2^(m+5*k+4) := by
  have a : k+1 ≤ 2^k := Nat.lt_two_pow_self
  apply (Nat.mul_le_mul_left (gap k m) a).trans
  unfold gap step
  rw [width_eq h,show m+5*k+4=(3+m)+(1+4*k)+k by omega,pow_add,pow_add,pow_add 2 3,pow_add 2 1]
  norm_num

theorem query_bounds (q : Prefix k m) :
    slope q ≤ cap k m ∧ intercept q ≤ cap k m ∧ band q ≤ cap k m := by
  have s := span q
  rw [Nat.add_mul,one_mul] at s
  have p : half k < 2*width k := by
    have t : 0 < half k := by unfold half;positivity
    unfold width;omega
  have a := Nat.mul_le_mul_left (step m) (Nat.succ_le_of_lt (q.lineNo.2.isLt.trans p))
  rw [Nat.mul_succ] at a
  have x : intercept q ≤ gap k m := by
    unfold intercept gap
    rw [Nat.add_mul,one_mul,Nat.mul_assoc]
    unfold step at a ⊢
    omega
  have u : 2^k ≤ 2*width k := by
    by_cases r : k=0
    · subst k;norm_num [width,half]
    have e := Nat.pos_of_ne_zero r
    have g := (Nat.le_mul_of_pos_right (2^k) e).trans (fits k)
    omega
  refine ⟨(Nat.mul_le_mul_left (step m) (q.lineNo.1.isLt.le.trans u)).trans (gap_le _ _),
    x.trans (gap_le _ _),le_trans ?_ (x.trans (gap_le _ _))⟩
  unfold intercept
  rw [Nat.add_mul,one_mul]
  omega

theorem single_exact (T : Finset (Site k)) (p q : Child k m) :
    Y T p + gap k m * X p = Y T q + gap k m * X q ↔ p=q := by
  refine ⟨fun e => ?_,fun e => by rw [e]⟩
  have a := Y_lt T p
  have b := Y_lt T q
  have x : X p=X q := by
    rcases lt_trichotomy (X p) (X q) with t|t|t
    · have := Nat.mul_le_mul_left (gap k m) (Nat.succ_le_of_lt t)
      rw [Nat.mul_succ] at this
      omega
    · exact t
    have := Nat.mul_le_mul_left (gap k m) (Nat.succ_le_of_lt t)
    rw [Nat.mul_succ] at this
    omega
  rw [x] at e
  exact xy_inj T (Prod.ext x (Nat.add_right_cancel e))

theorem single_bound (T : Finset (Site k)) (p : Child k m) :
    Y T p + gap k m * X p ≤ cap k m := by
  unfold cap
  rw [Nat.mul_succ,add_comm (Y T p)]
  exact Nat.add_le_add (Nat.mul_le_mul_left _ p.1.1.isLt.le) (Y_lt T p).le

abbrev Query (k m : ℕ) := Child k m ⊕ Prefix k m

def hit (T : Finset (Site k)) (j : Query k m) (p : Child k m) :=
  Sum.elim (fun q => p=q) (fun q => strip T q p) j

/-- 所有前缀和单点用同一整格坐标实现，严格间隔为一个格长。 -/
theorem integral_strip (T : Finset (Site k)) (j : Query k m) :
    ∃ (a : ℤ) (c w : ℕ), a.natAbs ≤ cap k m ∧ c ≤ cap k m ∧ w ≤ cap k m ∧
      ∀ p : Child k m, hit T j p ↔ |(Y T p:ℤ)-a*(X p:ℤ)-c| < w := by
  rcases j with q|q
  · refine ⟨-(gap k m:ℤ),Y T q+gap k m*X q,1,by simpa using gap_le k m,
      single_bound T q,(gap_pos _ _).trans_le (gap_le _ _),?_⟩
    intro p
    change p=q ↔ _
    rw [←single_exact T p q,abs_lt]
    push_cast
    rw [neg_mul,sub_neg_eq_add,←Int.natCast_mul,←Int.natCast_add]
    omega
  obtain ⟨s,c,w⟩ := query_bounds q
  refine ⟨slope q,intercept q,band q,by simpa using s,c,w,?_⟩
  intro p
  change strip T q p ↔ _
  rw [exact_strip,abs_lt,←Int.natCast_mul]
  omega

end Lattice

end
end EpsNets3D.Transversals.Lines
