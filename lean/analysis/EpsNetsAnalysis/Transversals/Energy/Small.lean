module

public import EpsNetsAnalysis.Transversals.Energy.Helly
public import EpsNetsAnalysis.Transversals.Navigation.Dense

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [FiniteDimensional ℝ H]

variable [Fintype I] {d : ℕ} {f : I → H}

theorem common_rows [Nonempty I] {T : I → J → Prop} (s : Solvable T) (h : 2 ≤ d)
    (l : lp T < (d:ℝ)/(d-1:ℝ)) (U : Finset J) (g : U.card ≤ d) :
    ∃ i,∀ j ∈ U,T i j := by
  by_contra! n
  obtain ⟨w,a,c⟩ := s.optimal
  have t (i) : Flat.mult T U i < U.card := by
    obtain ⟨j,e,b⟩ := n i
    exact card_lt_card ⟨filter_subset ..,fun m => b (mem_filter.mp (m e)).2⟩
  have b : (U.card:ℝ) ≤ lp T * ((U.card:ℝ)-1) := by
    apply (Flat.counting a U).trans
    rw [←c,sum_mul]
    exact sum_le_sum fun i _ => mul_le_mul_of_nonneg_left (le_sub_iff_add_le.mpr
      (by exact_mod_cast t i)) (a.lo i)
  obtain ⟨i⟩ := ‹Nonempty I›
  obtain ⟨j,_⟩ := n i
  have : Nonempty J := ⟨j⟩
  have y : (2:ℝ) ≤ d := by exact_mod_cast h
  have z : (U.card:ℝ) ≤ d := by exact_mod_cast g
  have v := (lt_div_iff₀ (by linarith : 0 < (d:ℝ)-1)).mp l
  nlinarith [s.one]

omit [Fintype I] [FiniteDimensional ℝ H] in
theorem flip (a : u ≠ 0) (b : v ≠ 0) : edge (pole v) (pole u) ↔ edge u v := by
  rw [edge_pole (pole_ne b),pole_twice b,edge_pole a,real_inner_comm]

theorem small_value [Nonempty I] (v : Valid f) (d : 2 ≤ finrank ℝ H)
    (l : lp (Eucl f) < (finrank ℝ H : ℝ)/((finrank ℝ H : ℝ)-1)) :
    opt (Eucl f) ≤ finrank ℝ H := by
  let P := univ.image (pole ∘ f)
  have h : Common P := by
    intro A s g
    choose k r using fun i : A => show ∃ j,pole (f j) = i.val from by simpa [P] using s i.property
    obtain ⟨i,w⟩ := common_rows v.solvable d l (univ.image k)
      (card_image_le.trans (by rw [card_univ,Fintype.card_coe];exact g))
    refine ⟨_,mem_image_of_mem _ (mem_univ i),fun j m => ?_⟩
    rw [←show pole (f (k ⟨j,m⟩))=j from r ⟨j,m⟩]
    exact (flip (v i) (v _)).mpr (w _ (mem_image_of_mem _ (mem_univ (⟨j,m⟩ : A))))
  have k : ∀ i ∈ P,i ≠ 0 := by
    intro i g
    obtain ⟨u,_,rfl⟩ := mem_image.mp g
    exact pole_ne (v u)
  obtain ⟨A,s,t,a⟩ := h.small d k
  rw [Flat.inversion v]
  apply le_trans (Flat.stab_le s _) t
  intro j
  obtain ⟨i,b,r⟩ := a _ (mem_image_of_mem _ (mem_univ j))
  refine ⟨i,b,?_⟩
  change edge (pole (f j)) i at r
  rw [edge_pole (pole_ne (v j)),pole_twice (v j),real_inner_comm] at r
  exact r

theorem three [Nonempty I] {p : I → Space 3} (v : Valid p)
    (h : lp (Eucl p) < 3/2) : opt (Eucl p) ≤ 3 := by
  have e : finrank ℝ (Space 3)=3 := by simp [Space]
  apply le_trans (small_value v (by omega) _) e.le
  rw [e]
  norm_num
  linarith

end
end EpsNets3D.Transversals.Energy
