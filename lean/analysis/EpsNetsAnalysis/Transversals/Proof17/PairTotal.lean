module

public import EpsNetsAnalysis.Transversals.Proof17.PairMass

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

def D (v : A → Space 3) (r : ℕ) :=
  (∑ p, ∑ q, flag (Exposed v p q r))/2

theorem partners (T : Parts A 3) (p : A) (c : ℝ) :
    (∑ q, if p = q then 0 else if p ∈ T.val ∧ q ∈ T.val then c/2 else 0) =
      if p ∈ T.val then c else 0 := by
  by_cases h : p ∈ T.val
  · have w (q : A) :
        (if p=q then (0:ℝ) else if p ∈ T.val ∧ q ∈ T.val then c/2 else 0) =
        if q ∈ T.val.erase p then c/2 else 0 := by
      by_cases l : q = p
      · subst q;simp
      simp [h,l,Ne.symm l]
    simp_rw [w]
    rw [← sum_filter,show univ.filter (fun q => q ∈ T.val.erase p) = T.val.erase p by ext;simp,
      sum_const,card_erase_of_mem h,size_part,ite_eq_left h]
    norm_num;ring
  simp [h]

theorem rent_sum (g : General v univ) (b : Selector v) (r : ℕ) :
    (∑ p, ∑ q, rent b r p q) = 3 * facets b id r - 2*D v r := by
  have e (p q : A) :
      rent b r p q = (∑ T : Parts A 3,
        if p=q then 0 else if p ∈ T.val ∧ q ∈ T.val then onLayer b T r/2 else 0) -
          flag (Exposed v p q r) := by
    by_cases n : p = q
    · subst q;simp [rent,Exposed,flag]
    simp [n,rent,joint]
  simp_rw [e,sum_sub_distrib]
  have w (p : A) :
      (∑ q, ∑ T : Parts A 3, if p=q then 0 else
          if p ∈ T.val ∧ q ∈ T.val then onLayer b T r/2 else 0) =
        ∑ T : Parts A 3, if p ∈ T.val then onLayer b T r else 0 := by
    rw [sum_comm]
    exact sum_congr rfl fun T _ => partners T p _
  simp_rw [w]
  rw [sum_comm (s:=univ) (t:=(univ : Finset (Parts A 3))),facets,mul_sum,D,
    mul_div_cancel₀ _ (by norm_num : (2:ℝ) ≠ 0)]
  congr 1
  refine sum_congr rfl fun T _ => ?_
  rw [← sum_filter,show univ.filter (fun i => i ∈ T.val) = T.val by ext;simp,
    sum_const,nsmul_eq_mul,size_part,layer_count g];norm_num

end
end EpsNets3D.Transversals.Records.PairDepth
