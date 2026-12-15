module

public import EpsNetsAnalysis.Transversals.Lattice.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph

namespace Physical
variable {I : Type} [Fintype I]

/-- 每条无向边只用一种有序编码。 -/
def key (i j : I) :=
  if Fintype.equivFin I i < Fintype.equivFin I j then (i,j) else (j,i)

theorem swap (i j : I) : key i j = key j i := by
  by_cases h : i = j
  · rw [h]
  have ne := (Fintype.equivFin I).injective.ne h
  unfold key
  split_ifs <;> first | rfl | omega

def edges (G : Graph I) : Finset (I × I) :=
  arcs fun i => (G.adj i).filter fun j => Fintype.equivFin I i < Fintype.equivFin I j

theorem mem_key (G : Graph I) (i j : I) : key i j ∈ edges G ↔ j ∈ G.adj i := by
  by_cases h : i = j
  · subst j
    simp [key,edges,arcs,G.free]
  have ne := (Fintype.equivFin I).injective.ne h
  rcases lt_or_gt_of_ne ne with l|l
  · simp [key,edges,arcs,l]
  · simp [key,edges,arcs,l,l.not_gt,G.symm j i]

theorem count (G : Graph I) : (edges G).card = cost G := by
  let f := Fintype.equivFin I
  let H : I → Finset I := fun i => (G.adj i).filter fun j => f i < f j
  have p (i : I) : (G.adj i).card = (H i).card + (reverse H i).card := by
    have t : reverse H i = ((G.adj i).filter fun j => ¬ f i < f j) := by
      ext j
      rw [mem_reverse]
      simp only [H,mem_filter,G.symm j i]
      constructor
      · exact fun a => ⟨a.1,a.2.not_gt⟩
      intro a
      exact ⟨a.1,(not_lt.mp a.2).lt_of_ne (fun e => G.free i ((f.injective e) ▸ a.1))⟩
    rw [t]
    exact (card_filter_add_card_filter_not ..).symm
  have q : total G = mass H + mass (reverse H) := by
    unfold total mass
    rw [← sum_add_distrib]
    exact sum_congr rfl fun i _ => p i
  rw [mass_reverse, ← twice] at q
  change (arcs H).card = _
  rw [arc_count]
  omega

def build (T : Finset (I × I)) : Graph I where
  adj i := univ.filter (fun j => i ≠ j ∧ key i j ∈ T)
  free i := by simp
  symm i j := by simp only [mem_filter,mem_univ,true_and,swap i j,ne_comm]

theorem build_cost (T : Finset (I × I)) : cost (build T) ≤ T.card := by
  rw [← count]
  apply card_le_card
  rintro ⟨i,j⟩ h
  simp only [edges,arcs,mem_filter,mem_univ,true_and] at h
  have eq : key i j = (i,j) := ite_eq_left h.2
  rw [← eq]
  exact (mem_filter.mp h.1).2.2

variable {d : I → I → ℝ}

def row (d : I → I → ℝ) (s t : I) :=
  (univ.filter (fun u => d u t < d s t)).image (key s)

def Hit {J : Type} (R : Finset (Finset J)) (T : Finset J) : Prop :=
  ∀ r ∈ R, ∃ j ∈ r, j ∈ T

/-- 每一行都须真实、未命中，并且覆盖所有尚未由最近邻解决的需求。
这是逐行包含关系，没有对任何解图或最优值作假设。 -/
structure Reduction (d : I → I → ℝ) (R : Finset (Finset (I × I))) : Prop where
  original : ∀ r ∈ R, ∃ s t, t ≠ s ∧ r = row d s t
  fresh : ∀ r ∈ R, Disjoint r (edges (forced d))
  sufficient : ∀ s t, t ≠ s →
    (∃ j ∈ row d s t, j ∈ edges (forced d)) ∨ ∃ r ∈ R, r ⊆ row d s t

namespace Reduction
variable {R : Finset (Finset (I × I))}

theorem project (red : Reduction d R) {G : Graph I} (h : good d G) :
    ∃ T, Hit R T ∧ cost (forced d) + T.card = cost G := by
  have sub : edges (forced d) ⊆ edges G := by
    rintro ⟨i,j⟩ m
    simp only [edges,arcs,mem_filter,mem_univ,true_and] at m ⊢
    exact ⟨mandatory h i m.1, m.2⟩
  refine ⟨edges G \ edges (forced d), ?_, ?_⟩
  · intro r hr
    have ds := red.fresh r hr
    obtain ⟨s,t,ne,rfl⟩ := red.original r hr
    obtain ⟨u,m,cmp⟩ := (h s).2 t ne
    have mem : key s u ∈ row d s t :=
      mem_image.mpr ⟨u,mem_filter.mpr ⟨mem_univ u,cmp⟩,rfl⟩
    exact ⟨_,mem,mem_sdiff.mpr ⟨(mem_key G s u).mpr m,disjoint_left.mp ds mem⟩⟩
  · have q := card_le_card sub
    rw [← count, ← count, card_sdiff_of_subset sub]
    omega

theorem realize (red : Reduction d R) {T : Finset (I × I)} (h : Hit R T) :
    ∃ G, good d G ∧ cost G ≤ cost (forced d) + T.card := by
  let U := edges (forced d) ∪ T
  refine ⟨build U, ?_, ?_⟩
  · intro s
    refine ⟨(build U).free s, fun t ne => ?_⟩
    have e : ∃ j ∈ row d s t, j ∈ U := by
      rcases red.sufficient s t ne with ⟨j,hj,hm⟩ | ⟨r,hr,sub⟩
      · exact ⟨j,hj,mem_union_left _ hm⟩
      obtain ⟨j,m,n⟩ := h r hr
      exact ⟨j,sub m,mem_union_right _ n⟩
    obtain ⟨j,m,n⟩ := e
    obtain ⟨u,mem,rfl⟩ := mem_image.mp m
    have cmp := (mem_filter.mp mem).2
    have neq : s ≠ u := fun eq => (by subst u; exact lt_irrefl _ cmp)
    exact ⟨u,mem_filter.mpr ⟨mem_univ _,neq,n⟩,cmp⟩
  · rw [← count (forced d)]
    exact (build_cost U).trans (card_union_le _ _)

end Reduction
end Physical

end
end EpsNets3D.Transversals.Lattice
