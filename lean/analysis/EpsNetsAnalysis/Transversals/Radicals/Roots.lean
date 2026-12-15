module

public import EpsNetsAnalysis.Transversals.Radicals.Tower
public import EpsNetsAnalysis.Transversals.Radicals.Parity
public import Mathlib.Analysis.Real.Sqrt

@[expose] public section

namespace EpsNets3D.Transversals.Radicals
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {K L : Subfield ℝ} {x y c r : ℝ}


variable [Fintype I] {u v : I → ℝ}

theorem independent (h : Transcendental K c) (e : Function.Injective v)
    (a : ∀ i,v i ∈ K) (s : ∀ i,u i ^ 2 = c + v i) :
    Free (extend K c) u univ := by
  refine ⟨fun i _ => ?_,?_⟩
  · rw [s]
    exact (extend K c).add_mem (gen _ _) (into _ _ (a i))
  intro S _ n b
  obtain ⟨p,q,m,r⟩ := b
  let w : I → K := fun i => -⟨v i,a i⟩
  have f : Function.Injective w := by
    intro i j y
    exact e (congrArg Subtype.val (neg_injective y))
  have d : q ≠ 0 := by intro l;exact m (by rw [l,map_zero])
  apply odd f n p q d
  apply (transcendental_iff_injective.mp h)
  have g : aeval c p = (∏ j ∈ S,u j)*aeval c q := ((eq_div_iff m).mp r).symm
  have l : (aeval c (∏ i ∈ S,(X-C (w i))):ℝ) = (∏ i ∈ S,u i)^2 := by
    rw [map_prod,← Finset.prod_pow]
    refine prod_congr rfl fun i _ => ?_
    rw [map_sub,aeval_X,aeval_C,s]
    change c - -v i = c + v i
    ring
  rw [map_mul,map_mul,map_mul,g,l]
  ring

/-- 一次共同平移同时保证正性与根式独立，纵坐标也保留在系数域。 -/
theorem translate [Nonempty I] (e : Function.Injective v) (y : I → ℝ) :
    ∃ (L : Subfield ℝ) (c : ℝ), (∀ i,0 < c+v i) ∧ (∀ i,c+v i ∈ L) ∧
      (∀ i,y i ∈ L) ∧ Free L (fun i => Real.sqrt (c+v i)) univ := by
  obtain ⟨K,b,a⟩ := small (univ.image v ∪ univ.image y)
  obtain ⟨j,_,g⟩ := exists_max_image univ (fun i => -v i) univ_nonempty
  obtain ⟨c,h,t⟩ := fresh K (-v j)
  have z (i) : 0 < c+v i := by linarith only [h,g i (mem_univ i)]
  have l (i) : v i ∈ K := a _ (mem_union_left _ (mem_image_of_mem v (mem_univ i)))
  exact ⟨extend K c,c,z,fun i => (extend K c).add_mem (gen _ _) (into _ _ (l i)),
    fun i => into _ _ (a _ (mem_union_right _ (mem_image_of_mem y (mem_univ i)))),
    independent t e l (fun i => Real.sq_sqrt (z i).le)⟩

end
end EpsNets3D.Transversals.Radicals
