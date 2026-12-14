module

public import EpsNetsAnalysis.Transversals.Planar.Chosen
public import Mathlib.Algebra.BigOperators.Group.Finset.Sigma
public import Mathlib.Data.Fintype.Prod

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

/-- 每个源点都用一行表示邻接点，整数计数不区分目标处的等距候选者。 -/
def Row (d : I → I → ℝ) (u : I) (s : Finset I) : Prop :=
  u ∉ s ∧ ∀ t, t ≠ u → ∃ v ∈ s, d v t < d u t

def Directed (d : I → I → ℝ) (G : I → Finset I) : Prop := ∀ i, Row d i (G i)

def Symmetric (G : I → Finset I) : Prop := ∀ i j, j ∈ G i ↔ i ∈ G j

structure Graph (I : Type) where
  adj : I → Finset I
  symm : Symmetric adj
  free : ∀ i, i ∉ adj i

def good (d : I → I → ℝ) (G : Graph I) : Prop := Directed d G.adj

theorem Row.mono {s r : Finset I} (h : Row d u s) (a : s ⊆ r) (b : u ∉ r) : Row d u r := by
  refine ⟨b,fun t e => ?_⟩
  obtain ⟨v,m,p⟩ := h.2 t e
  exact ⟨v,a m,p⟩

variable [Fintype I]

def mass (G : I → Finset I) : ℕ := ∑ i, (G i).card

def reverse (G : I → Finset I) (i : I) : Finset I :=
  univ.filter fun j => i ∈ G j

theorem mem_reverse {G : I → Finset I} : v ∈ reverse G u ↔ u ∈ G v := by
  simp only [reverse,mem_filter,mem_univ,true_and]

def arcs (G : I → Finset I) : Finset (I × I) :=
  univ.filter fun e => e.2 ∈ G e.1

theorem arc_count (G : I → Finset I) : (arcs G).card = mass G := by
  calc
    _ = ∑ e ∈ (univ : Finset (I × I)), if e.2 ∈ G e.1 then 1 else 0 := by
      simp [arcs]
    _ = mass G := by
      rw [Fintype.sum_prod_type]
      simp [mass]

theorem mass_reverse (G : I → Finset I) : mass (reverse G) = mass G := by
  have f : arcs (reverse G) = (arcs G).image Prod.swap := by
    ext ⟨i,j⟩
    simp only [arcs,mem_filter,mem_univ,true_and,mem_reverse,mem_image]
    exact ⟨fun a => ⟨(j,i),a,rfl⟩,by rintro ⟨⟨x,y⟩,a,e⟩; cases e; exact a⟩
  rw [← arc_count,f,card_image_of_injective _ Prod.swap_injective,arc_count]

theorem mass_le {G H : I → Finset I} (h : ∀ i, G i ⊆ H i) : mass G ≤ mass H :=
  sum_le_sum fun i _ => card_le_card (h i)

theorem mass_add {G H : I → Finset I} :
    mass (fun i => G i ∪ H i) ≤ mass G + mass H := by
  unfold mass
  rw [← sum_add_distrib]
  exact sum_le_sum fun i _ => card_union_le _ _

theorem mass_cut (G H : I → Finset I) (h : ∀ i, H i ⊆ G i) :
    mass H + mass (fun i => G i \ H i) = mass G := by
  unfold mass
  rw [← sum_add_distrib]
  refine sum_congr rfl fun i _ => ?_
  rw [card_sdiff_of_subset (h i),Nat.add_sub_of_le (card_le_card (h i))]

def total (G : Graph I) : ℕ := mass G.adj

/-- 上三角只保留每条无向边的一种方向，故度数总和恰好是费用的两倍。 -/
def cost (G : Graph I) : ℕ := total G / 2

theorem twice (G : Graph I) : 2 * cost G = total G := by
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
  rw [mass_reverse] at q
  unfold cost
  omega

end
end EpsNets3D.Transversals.NetGraph
