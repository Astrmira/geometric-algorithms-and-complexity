module

public import EpsNetsAnalysis.Transversals.Rows.Block
public import EpsNetsAnalysis.Transversals.Rows.Suffix

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def rate (k : ℕ) : ℝ := 400*2^k*((k:ℝ)+1)^2

theorem rate_pos (k : ℕ) : 0 ≤ rate k := by unfold rate;positivity

theorem rate_step (k : ℕ) :
    2*rate k/(((k:ℝ)+1)/(k+2)) +
      4*(75+24*(2:ℝ)^k)/(1/((k:ℝ)+2)) ≤ rate (k+1) := by
  unfold rate
  rw [Nat.cast_succ,pow_succ _ k,div_div_eq_mul_div,div_div_eq_mul_div,div_one]
  field_simp
  have e := one_le_pow₀ (by norm_num : (1:ℝ) ≤ 2) (n:=k)
  nlinarith [mul_le_mul_of_nonneg_right e (show 0 ≤ (k:ℝ) by positivity),
    mul_le_mul_of_nonneg_right e (sq_nonneg (k:ℝ))]

variable [Fintype X]

theorem Intervals.one_row (h : Intervals F f) (lo hi : I → ℕ) (y : X → ℕ)
    (d : ∀ i ∈ S,0 ≤ w i) (k : ℕ) :
    Control S (rect F y lo hi)
      (depth S (fun i x => rect F y lo hi i x ∧ y x=k) w)
      (75*(∑ i ∈ S,w i)) := by
  let A := fun i x => F i x ∧ lo i ≤ k ∧ k ≤ hi i
  have g : Intervals A f :=
    fun i a b c p q l r => ⟨h i _ _ _ p q l.1 r.1,l.2⟩
  have t := g.suffix_sum d (lo:=fun _ => 0) (p:=0) (by simp) (fun _ => 0)
  norm_num at t
  intro a p n
  have e (r : ℕ) : ∃ V : Finset I,0 < r →
      Covers S (suffix A (fun _ => 0) (fun _ => 0)) w (a*r) V ∧
      V.card=price S (suffix A (fun _ => 0) (fun _ => 0)) w (a*r) := by
    by_cases l : 0 < r
    · obtain ⟨V,c,u⟩ := attain (by positivity : 0 < a*r) S (suffix A (fun _ => 0) (fun _ => 0)) w
      exact ⟨V,fun _ => ⟨c,u⟩⟩
    exact ⟨∅,fun v => (l v).elim⟩
  choose V z using e
  refine ⟨V,fun i m => ?_,?_⟩
  · have j : 0 < i := (mem_Icc.mp m).1
    have v := (z i j).1
    refine ⟨v.1,fun x b => ?_⟩
    obtain ⟨_,_,_,q⟩ := meet (by positivity) b
    have u : a*i ≤ depth S (suffix A (fun _ => 0) (fun _ => 0)) w x := by
      simpa [depth,rect,q,A,suffix] using b
    obtain ⟨r,f,o⟩ := v.2 x u
    exact ⟨r,f,by simpa [suffix,A,rect,q] using o⟩
  apply le_trans _ (t a p n)
  exact mul_le_mul_of_nonneg_left (sum_le_sum fun i m =>
    Nat.cast_le.mpr (z i (mem_Icc.mp m).1).2.le) p.le

theorem Intervals.two_rows (h : Intervals F f) (lo hi : I → ℕ) (d : ∀ i ∈ S,0 ≤ w i)
    (q : ∀ x,y x < 2) :
    Bound S (rect F y lo hi) w (rate 0*(∑ i ∈ S,w i)) := by
  have t := (h.one_row lo hi y d 0).combine (h.one_row lo hi y d 1)
    (by norm_num : (0:ℝ)<1/2) (by norm_num : (0:ℝ)<1/2) (by norm_num)
  apply t.finish
  · intro x
    rcases (show y x=0 ∨ y x=1 by have := q x;omega) with e|e <;> simp [depth,e]
  norm_num [rate]
  linarith [sum_nonneg d]


end
end EpsNets3D.Transversals.Rows
