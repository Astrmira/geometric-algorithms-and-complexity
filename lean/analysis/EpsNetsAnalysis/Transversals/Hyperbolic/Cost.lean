module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Caps
public import EpsNetsAnalysis.Transversals.Moments.Extension

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {R : I → J → Prop} {L : I → I → Prop} {f : I ⊕ J → ℝ × Space d}
  {p : J → Space d} {U : I → Space d}

open Moment
variable [Fintype I] [Fintype J]

theorem Induced.lp (e : Induced R L f) {w : I → ℝ} (h : Feasible R w) (l : Feasible L w) :
    Nav.lp (compare (source _) f) ≤ ∑ i,w i := by
  let g : I → I ⊕ J := Sum.inl
  have a : Function.Injective g := Sum.inl_injective
  have s : Feasible (fun i => compare (source _) f (g i)) w := by
    refine ⟨h.lo,h.hi,?_⟩
    rintro (i|j)
    · refine (l.hit i).trans (sum_le_sum_of_subset_of_nonneg ?_ fun k _ _ => h.lo _)
      intro k m
      exact mem_filter.mpr ⟨mem_univ _,e.core _ _ (mem_filter.mp m).2⟩
    refine (h.hit j).trans (sum_le_sum_of_subset_of_nonneg ?_ fun k _ _ => h.lo _)
    intro k m
    exact mem_filter.mpr ⟨mem_univ _,(e.target _ _).mpr (mem_filter.mp m).2⟩
  exact (fill_feasible a s).lp_le.trans_eq (fill_sum a _)

theorem Induced.upper (e : Induced R L f) {S : Finset I} (h : Cover R S) (l : Cover L S) :
    opt (compare (source _) f) ≤ S.card := by
  have z : Cover (compare (source _) f) (S.image Sum.inl) := by
    rintro (i|j)
    · obtain ⟨k,v,a⟩ := l i
      exact ⟨_,mem_image_of_mem _ v,e.core _ _ a⟩
    obtain ⟨k,v,a⟩ := h j
    exact ⟨_,mem_image_of_mem _ v,(e.target _ _).mpr a⟩
  exact z.opt_le.trans card_image_le

theorem fraction {k : ℕ} (o : 1 ≤ k) (b : ∀ j,k ≤ (univ.filter (fun i => R i j)).card) :
    Feasible R (fun _ => 1/(k:ℝ)) := by
  have y : (1:ℝ) ≤ k := by exact_mod_cast o
  have x : (0:ℝ) < k := by linarith
  refine ⟨fun _ => by positivity,fun _ => (div_le_one x).mpr y,?_⟩
  intro j
  rw [load,sum_const,nsmul_eq_mul,mul_one_div,le_div_iff₀ x,one_mul]
  exact_mod_cast b j

theorem Induced.uniform (e : Induced R L f) {k : ℕ} (o : 1 ≤ k)
    (b : ∀ j,k ≤ (univ.filter (fun i => R i j)).card)
    (u : ∀ j,k ≤ (univ.filter (fun i => L i j)).card) :
    Nav.lp (compare (source _) f) ≤ (Fintype.card I:ℝ)/k := by
  refine (e.lp (fraction o b) (fraction o u)).trans_eq ?_
  rw [sum_const,card_univ,nsmul_eq_mul,mul_one_div]

end
end EpsNets3D.Transversals.Hyp
