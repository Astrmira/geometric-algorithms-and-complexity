module

public import EpsNetsAnalysis.Transversals.UniformCover.Numeric

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

/-- 等权解只用到每个覆盖集合至少含 k 个不同变量。 -/
structure Params (u p q : ℝ) : Prop where
  pos : 0 ≤ p
  cap : p ≤ 1
  nonneg : 0 ≤ q
  upper : q ≤ p
  lower : p+p ≤ 1+q
  hit : 1 ≤ u*p
  inc : p ≤ u*q
  exc : 1-p ≤ (u-1)*(p-q)

theorem homogeneous {J : Type} {R : I → J → Prop}
    (h : ∀ j, k ≤ (univ.filter fun i => R i j).card) (e : Params k p q) :
    SA R (fun _ => p) (iso p q) := by
  have b (j : J) : (k:ℝ) ≤ (univ.filter fun i => R i j).card := by exact_mod_cast h j
  have u (i j : I) : iso p q i j ≤ p := by unfold iso; split;exact le_rfl;exact e.upper
  refine ⟨⟨fun _ => e.pos,fun _ => e.cap,?_⟩,by simp [iso],
    fun i j => by by_cases t : i=j;rw [t];simp [iso,t,Ne.symm t],?_,u,?_,?_,?_⟩
  · intro j
    rw [load,sum_const,nsmul_eq_mul]
    exact e.hit.trans (mul_le_mul_of_nonneg_right (b j) e.pos)
  · intro i j
    unfold iso
    split;exact e.pos;exact e.nonneg
  · intro i j
    unfold iso
    split;linarith [e.cap];exact e.lower
  · intro i j
    refine (e.inc.trans (mul_le_mul_of_nonneg_right (b j) e.nonneg)).trans ?_
    rw [←nsmul_eq_mul,←sum_const]
    exact sum_le_sum fun t _ => by unfold iso;split;exact e.upper;exact le_rfl
  intro i j
  let S := univ.filter fun i => R i j
  have v : (k:ℝ)-1 ≤ (S.erase i).card := by
    have g : k ≤ (S.erase i).card+1 := (h j).trans (by
      by_cases m : i ∈ S
      · change S.card ≤ _
        rw [card_erase_of_mem m];omega
      change S.card ≤ _
      rw [erase_eq_of_notMem m];omega)
    rw [sub_le_iff_le_add]
    exact_mod_cast g
  refine (e.exc.trans (mul_le_mul_of_nonneg_right v (sub_nonneg.mpr e.upper))).trans ?_
  calc
    _ = ∑ t ∈ S.erase i, (p - iso p q i t) := by
      rw [←nsmul_eq_mul,←sum_const]
      exact sum_congr rfl fun t m => by rw [iso,ite_eq_right (mem_erase.mp m).1.symm]
    _ ≤ ∑ t ∈ S,(p - iso p q i t) :=
      sum_le_sum_of_subset_of_nonneg (erase_subset ..) fun t _ _ => sub_nonneg.mpr (u i t)

def partner (u p : ℝ) := (u*p-1)/(u-1)

theorem partner_eq (e : 2 ≤ u) : (u-1)*partner u p = u*p-1 :=
  mul_div_cancel₀ _ (by linarith)

theorem construct (e : 2 ≤ u) (l : u/crossing u ≤ p) (a : p ≤ 1) :
    Params u p (partner u p) := by
  have v : 0 < u-1 := by linarith
  have g := cross_pos e
  have i : 0 ≤ p := (div_nonneg (by linarith) g.le).trans l
  rw [div_le_iff₀ g] at l
  unfold crossing at l
  have h := partner_eq (p:=p) e
  have m : p ≤ u * partner u p := by
    apply le_of_mul_le_mul_left _ v
    linarith only [l,congrArg (u*·) h]
  have j : 0 ≤ partner u p := nonneg_of_mul_nonneg_right (i.trans m) (by linarith)
  refine ⟨i,a,j,?_,?_,?_,m,?_⟩
  · apply le_of_mul_le_mul_left _ v;linarith
  · apply le_of_mul_le_mul_left _ v;nlinarith
  · nlinarith
  linarith

theorem variance_bound (e : 2 ≤ u) (l : (n-1)/(u-1) ≤ n*p) (a : p ≤ 1) :
    n*p^2 ≤ p+(n-1)*partner u p := by
  have v : 0 < u-1 := by linarith
  rw [div_le_iff₀ v] at l
  apply le_of_mul_le_mul_left _ v
  linarith only [congrArg ((n-1)*·) (partner_eq (p:=p) e),
    mul_le_mul_of_nonneg_left l (sub_nonneg.mpr a)]

theorem basic_sa (e : 2 ≤ k) (l : (k:ℝ)/crossing k ≤ p) (a : p ≤ 1) :
    SA (Complete I k) (fun _ => p) (iso p (partner k p)) := by
  refine homogeneous (k:=k) ?_ (construct (by exact_mod_cast e) l a)
  intro T
  have s : univ.filter (fun i => Complete I k i T) = T.val := by
    ext
    rw [mem_filter]
    exact and_iff_right (mem_univ _)
  rw [s];exact T.property.ge

end
end EpsNets3D.Transversals.Uniform
