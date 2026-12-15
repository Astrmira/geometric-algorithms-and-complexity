module

public import EpsNetsAnalysis.Transversals.Navigation.Dense
public import EpsNetsAnalysis.Transversals.Navigation.Greedy
public import EpsNetsAnalysis.Transversals.Navigation.Packing
public import Mathlib.Data.Fin.VecNotation

@[expose] public section
namespace EpsNets3D.Transversals.Six
noncomputable section
open Finset Nav
open scoped Classical

-- 由每个候选至多覆盖六个已选目标推出分数与整数费用的共同上界。
theorem charge {I : Type} [Fintype I] {R : I → I → Prop}
    (sol : Solvable R) (G : Finset I)
    (bound : ∀ i, (G.filter (R i)).card ≤ 6) :
    (G.card : ℝ) ≤ 6*lp R ∧ G.card ≤ 6*opt R := by
  obtain ⟨w,h,e⟩ := sol.optimal
  have a := h.test (y:=pick G) (by intro i; unfold pick; split <;> norm_num)
  rw [pick_sum] at a
  have b (i : I) : load (rev R) (pick G) i ≤ 6 := by
    have eq : load (rev R) (pick G) i = ((G.filter (R i)).card : ℝ) := by
      unfold load pick rev
      rw [← sum_filter, sum_const, nsmul_eq_mul, mul_one]
      congr 2
      ext j
      simp [and_comm]
    rw [eq]
    exact_mod_cast bound i
  have le : (G.card : ℝ) ≤ 6*lp R := by
    rw [← e, mul_comm, sum_mul]
    exact a.trans (sum_le_sum fun i _ => mul_le_mul_of_nonneg_left (b i) (h.lo i))
  exact ⟨le, by exact_mod_cast (le.trans
    (mul_le_mul_of_nonneg_left sol.lp_opt (by norm_num : (0:ℝ) ≤ 6)))⟩

def coord : Fin 7 → Fin 3 → ℤ :=
  ![![21,0,0], ![10,39,0], ![9,7,38], ![9,7,-38],
    ![-22,26,21], ![-22,26,-21], ![11,18,0]]

def pts (i : Fin 7) : Space 3 := WithLp.toLp 2 (fun j => (coord i j : ℝ))

def dot (i j : Fin 7) : ℤ := ∑ k, coord i k * coord j k

theorem inner_points (i j : Fin 7) : inner ℝ (pts i) (pts j) = (dot i j : ℝ) := by
  rw [inner_sum]
  simp [dot, pts]

theorem length_sq (i : Fin 7) : ‖pts i‖^2 = (dot i i : ℝ) := by
  rw [← inner_points, real_inner_self_eq_norm_sq]

theorem incidence (i j : Fin 7) : Eucl pts i j ↔ 2 * dot i j > dot i i := by
  unfold Eucl edge
  rw [inner_points, length_sq]
  norm_cast

set_option maxRecDepth 8192
theorem literal :
    (∀ i, 0 < dot i i) ∧
    (∀ i j, i ≠ j → ∃ k, coord i k ≠ coord j k) ∧
    (∀ i, 2 * dot 6 i > dot 6 6) ∧
    (2 * dot 0 6 > dot 0 0) ∧
    (dot 0 0 < dot 6 6) ∧
    (∀ i j, i ≠ 6 → j ≠ 6 → i ≠ j → 2*dot i j ≤ dot i i) := by
  decide +kernel

theorem geometry : Valid pts ∧ Function.Injective pts := by
  constructor
  · intro i hi
    have h : (0:ℝ) < dot i i := by exact_mod_cast literal.1 i
    rw [← length_sq,hi] at h
    norm_num at h
  · intro i j h
    by_contra ne
    obtain ⟨k,d⟩ := literal.2.1 i j ne
    have e : (coord i k : ℝ) = coord j k := congrArg (fun p : Space 3 => p k) h
    exact d (by exact_mod_cast e)

def Ordered (G : Finset (Fin 7)) :=
  (∀ j, ∃ i ∈ G, Eucl pts i j ∧ ‖pts i‖ ≤ ‖pts j‖) ∧
  (∀ i ∈ G, ∀ j ∈ G, i ≠ j →
    (‖pts i‖ ≤ ‖pts j‖ ∧ ¬ Eucl pts i j) ∨ (‖pts j‖ ≤ ‖pts i‖ ∧ ¬ Eucl pts j i))

theorem sharp :
    opt (Eucl pts) = 1 ∧ lp (Eucl pts) = 1 ∧
    (∃ G, Ordered G) ∧ ∀ G, Ordered G → G.card = 6 := by
  obtain ⟨_,_,all,h0,small,noedge⟩ := literal
  have row (i) := (incidence 6 i).mpr (all i)
  have sol : Solvable (Eucl pts) := fun j => ⟨6,row j⟩
  have cover : Cover (Eucl pts) {6} := fun j => ⟨6,mem_singleton_self _,row j⟩
  have o : opt (Eucl pts) = 1 :=
    le_antisymm (cover.opt_le.trans_eq (card_singleton _)) sol.pos
  have l := sol.lp_opt
  rw [o,Nat.cast_one] at l
  refine ⟨o,le_antisymm l sol.one,?_,?_⟩
  · obtain ⟨G,_,a,b⟩ := Nav.greedy (A:=Eucl pts) (fun i => edge_self (geometry.1 i))
      (fun i => ‖pts i‖) univ
    exact ⟨G,(fun j => a j (mem_univ _)),b⟩
  · intro G h
    have first : (0 : Fin 7) ∈ G := by
      obtain ⟨i,mi,a,b⟩ := h.1 0
      by_cases q : i = 6
      · subst i
        have le := pow_le_pow_left₀ (norm_nonneg _) b 2
        rw [length_sq,length_sq] at le
        exact False.elim (small.not_ge (by exact_mod_cast le))
      by_cases t : i = 0
      · exact t ▸ mi
      exact False.elim ((noedge i 0 q (by decide) t).not_gt ((incidence i 0).mp a))
    have six : (6 : Fin 7) ∉ G := by
      intro g
      rcases h.2 0 first 6 g (by decide) with u|u
      · exact u.2 ((incidence _ _).mpr h0)
      · exact u.2 (row 0)
    have eq : G = univ.erase (6 : Fin 7) := by
      ext j
      simp only [mem_erase,mem_univ,and_true]
      refine ⟨fun g e => six (e ▸ g),fun ne => ?_⟩
      obtain ⟨i,mi,a,_⟩ := h.1 j
      by_cases t : i = j
      · exact t ▸ mi
      have q : i ≠ 6 := fun e => six (e ▸ mi)
      exact False.elim ((noedge i j q ne t).not_gt ((incidence i j).mp a))
    rw [eq, card_erase_of_mem (mem_univ _),card_univ,Fintype.card_fin]

end
end EpsNets3D.Transversals.Six
