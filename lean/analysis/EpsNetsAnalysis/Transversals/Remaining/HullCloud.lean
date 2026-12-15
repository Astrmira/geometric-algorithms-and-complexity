module

public import EpsNetsAnalysis.Transversals.Remaining.HullLimit
public import EpsNetsAnalysis.Transversals.Remaining.SiteSigns

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

open FreeSites
variable [Fintype I] [Fintype J]

/-- 一列细分样本保留每一项严格测试，并允许对最多四个点作任意仿射插值。 -/
def Regular (v : Cloud I) := ∀ n, General (v n) univ

theorem Spatial.smooth (s : Spatial R) : ∃ v, Fits R v ∧ Regular v := by
  obtain ⟨x,a,b,d⟩ := s
  have C (j : J) := (a j).continuous_of_finiteDimensional
  choose w t r h using fun n =>
    strict_tests (fun u : Copies I n => x u.1) (fun j y => a j y) b C
  refine ⟨w,fun n => ⟨fun j => ⟨a j,t n j,fun i => ?_⟩,?_⟩,r⟩
  · rw [liftHits,d]
    exact ⟨(h n i j).1,fun q => Classical.byContradiction fun l => q.not_gt ((h n i j).2 l)⟩
  · intro i k eq
    exact (r n).inj (by decide) (mem_univ _) (mem_univ _) eq

variable {A : Type} [Fintype A]

def Flat (v : A → Space 3) (a : Score) (b : ℝ) := univ.filter fun i => a (v i) = b

theorem flat_size {v : A → Space 3} (h : General v univ) {a : Score} (e : a ≠ 0) (b : ℝ) :
    (Flat v a b).card ≤ 3 := by
  by_contra! n
  obtain ⟨S,l,k⟩ := exists_subset_card_eq (show 4 ≤ (Flat v a b).card from n)
  let F := trial v S
  have z : Module.finrank ℝ (Form 3) = Module.finrank ℝ (S → ℝ) := by
    rw [Module.finrank_prod,Module.finrank_pi,Module.finrank_self,
      Fintype.card_coe,finrank_euclideanSpace,Fintype.card_fin,k]
  have p : Function.Surjective F := by
    intro y
    obtain ⟨w,u⟩ := h S (subset_univ _) (by omega)
      (fun i => if hi : i ∈ S then y ⟨i,hi⟩ else 0)
    exact ⟨w,funext fun i => (u i.val i.property).trans (by simp [i.property])⟩
  have inj := (LinearMap.injective_iff_surjective_of_finrank_eq_finrank z).mpr p
  let f : Form 3 := ((InnerProductSpace.toDual ℝ (Space 3)).symm a.toContinuousLinearMap,-b)
  have a0 (x) : eval f x = a x - b := by simp [FreeSites.eval,f,sub_eq_add_neg]
  have q : f = 0 := by
    apply inj
    rw [map_zero]
    ext i
    change eval f (v i.val) = 0
    rw [a0,(mem_filter.mp (l i.property)).2,sub_self]
  have y (x) := a0 x
  rw [q] at y
  apply e
  ext x
  have t := y 0
  have u := y x
  simp [FreeSites.eval] at t u
  change a x = 0
  linarith

end
end EpsNets3D.Transversals.Records
