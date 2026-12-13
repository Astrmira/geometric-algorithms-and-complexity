module

public import Mathlib.Analysis.Convex.Radon
public import Mathlib.Analysis.Convex.Caratheodory
public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

/- 调整零线性组合的符号，保证总系数非负且有一个严格为正的系数。 -/
omit [FiniteDimensional ℝ H] in
theorem orient (h : ¬ LinearIndepOn ℝ (fun u => u-q) (A : Set H)) :
    ∃ g : H → ℝ, (∑ u ∈ A, g u • u) = (∑ u ∈ A,g u) • q ∧
      0 ≤ ∑ u ∈ A, g u ∧ ∃ u ∈ A, 0 < g u := by
  obtain ⟨f,z,u,a,b⟩ := not_linearIndepOn_finset_iff.mp h
  simp only [smul_sub,sum_sub_distrib,←sum_smul,sub_eq_zero] at z
  rcases le_or_gt 0 (∑ i ∈ A, f i) with c|c
  · refine ⟨f,z,c,?_⟩
    by_contra! e
    have k := sum_nonpos e
    exact b ((sum_eq_zero_iff_of_nonpos e).mp (le_antisymm k c) u a)
  refine ⟨fun i => -f i,by simp [z],by simpa using c.le,?_⟩
  by_contra! e
  exact c.not_ge (sum_nonneg (fun i h => neg_nonpos.mp (e i h)))

omit [FiniteDimensional ℝ H] [InnerProductSpace ℝ H] [NormedAddCommGroup H] in
theorem trim (w g : H → ℝ) (o : ∀ u ∈ A, 0 ≤ w u) (e : ∃ u ∈ A, 0 < g u) :
    ∃ a b, a ∈ A ∧ 0 ≤ b ∧ w a-b*g a = 0 ∧ ∀ u ∈ A, 0 ≤ w u-b*g u := by
  let C := A.filter fun i => 0 < g i
  obtain ⟨i,h,v⟩ := e
  obtain ⟨a,r,m⟩ := exists_min_image C (fun i => w i/g i) ⟨i,mem_filter.mpr ⟨h,v⟩⟩
  obtain ⟨s,t⟩ := mem_filter.mp r
  have k := div_nonneg (o _ s) t.le
  refine ⟨a,_,s,k,sub_eq_zero.mpr (div_mul_cancel₀ _ t.ne').symm,?_⟩
  intro u p
  apply sub_nonneg.mpr
  rcases le_or_gt (g u) 0 with l|l
  · exact (mul_nonpos_of_nonneg_of_nonpos k l).trans (o _ p)
  exact (le_div_iff₀ l).mp (m _ (mem_filter.mpr ⟨p,l⟩))

theorem fan (m : finrank ℝ H < A.card) (e : q ∉ A) (p : x ∈ convexHull ℝ (A:Set H)) :
    ∃ a ∈ A, x ∈ convexHull ℝ (↑(insert q (A.erase a)):Set H) := by
  have dep : ¬ LinearIndepOn ℝ (fun u => u-q) (A:Set H) := by
    intro c
    have b : LinearIndependent ℝ (fun z : A => z.val-q) := c
    have v := b.fintype_card_le_finrank
    rw [Fintype.card_coe] at v
    exact m.not_ge v
  obtain ⟨g,d,l,r⟩ := orient dep
  obtain ⟨w,o,s,k⟩ := Finset.mem_convexHull'.mp p
  obtain ⟨a,b,u,v,z,h⟩ := trim w g o r
  let f (i : H) := w i-b*g i
  let c := b*(∑ i ∈ A,g i)
  have fz : f a = 0 := z
  have y : ∑ i ∈ A.erase a,f i = 1-c := by
    rw [sum_erase_eq_sub u,fz,sub_zero]
    simp only [f,c,sum_sub_distrib,←mul_sum,s]
  have t : ∑ i ∈ A.erase a,f i • i = x-c • q := by
    rw [sum_erase_eq_sub u,fz,zero_smul,sub_zero]
    simp only [f,c,sub_smul,mul_smul,sum_sub_distrib,←Finset.smul_sum,k,d]
  refine ⟨a,u,Finset.mem_convexHull'.mpr ⟨fun i => if i=q then c else f i,?_,?_,?_⟩⟩
  · intro i j
    dsimp only
    split
    · exact mul_nonneg v l
    next n => exact h _ (mem_of_mem_erase ((mem_insert.mp j).resolve_left n))
  · simp only [sum_insert (mt mem_of_mem_erase e),↓reduceIte]
    have a' : (∑ i ∈ A.erase a, if i=q then c else f i) = ∑ i ∈ A.erase a, f i :=
      sum_congr rfl fun i r => ite_eq_right (fun b' : i=q => e (b' ▸ mem_of_mem_erase r))
    rw [a',y,add_sub_cancel]
  · simp only [sum_insert (mt mem_of_mem_erase e),↓reduceIte]
    have a' : (∑ i ∈ A.erase a, (if i=q then c else f i) • i) = ∑ i ∈ A.erase a, f i • i :=
      sum_congr rfl fun i r => by rw [ite_eq_right (fun b' : i=q => e (b' ▸ mem_of_mem_erase r))]
    rw [a',t,add_sub_cancel]

end
end EpsNets3D.Transversals.Flat
