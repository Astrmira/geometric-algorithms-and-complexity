module

public import EpsNetsAnalysis.Transversals.Remaining.BandSlices

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t r : ℕ} {F : Index M t → Pt}

def Hitting (F : Index M t → Pt) (r : ℕ) (N : Finset (Index M t)) :=
  ∀ B, r ≤ #(hits F B) → ∃ u ∈ N, u ∈ hits F B
def Weights (F : Index M t → Pt) (r : ℕ) (w : Index M t → ℝ) :=
  ∀ B, r ≤ #(hits F B) → 1 ≤ ∑ u ∈ hits F B, w u

def marks (N : Finset (Index M t)) (i : Fin M) :=
  univ.filter fun a => (i,a) ∈ N

theorem marks_total (N : Finset (Index M t)) : ∑ i, #(marks N i) = #N := by
  have s := Fintype.sum_prod_type (fun x : Index M t => if x ∈ N then (1:ℕ) else 0)
  simp only [← sum_filter,sum_const,smul_eq_mul,mul_one,filter_mem_eq_inter,univ_inter] at s
  exact s.symm

theorem omit_one {N : Finset (Index M t)} {i : Fin M} [NeZero t] (h : #(marks N i) ≤ 1) :
    ∃ l : Fin t, ∀ a, (i,a) ∈ N → a = l := by
  by_cases k : ∃ a, (i,a) ∈ N
  · obtain ⟨c,e⟩ := k
    exact ⟨c,fun a p => card_le_one.mp h a (by simp [marks,p]) c (by simp [marks,e])⟩
  exact ⟨0,fun a p => False.elim (k ⟨a,p⟩)⟩

variable [NeZero M] [NeZero t] {N : Finset (Index M t)}

theorem Board.sparse (p : Board F) (n : Hitting F r N) (ht : 3 ≤ t) (hi : r ≤ 2*t-2)
    {i j : Fin M} (d : i ≠ j) (x : #(marks N i) ≤ 1) (y : #(marks N j) ≤ 1) : False := by
  obtain ⟨l,a⟩ := omit_one x
  obtain ⟨u,b⟩ := omit_one y
  have z : #(Icc l l) = 1 := by simp
  have g : #(Icc u u) = 1 := by simp
  obtain ⟨B,e⟩ := p.joint d (le_refl l) (le_refl u) (by omega)
  obtain ⟨⟨k,c⟩,s,f⟩ := n B (by rw [e,joint_size d];omega)
  rw [e,mem_union,in_strip,in_strip] at f
  rcases f with ⟨h,h1⟩|⟨h,h1⟩
  · change k = i at h
    subst k
    exact (mem_compl.mp h1) (by simp [a c s])
  · change k = j at h
    subst k
    exact (mem_compl.mp h1) (by simp [b c s])

theorem Board.some_mark (p : Board F) (n : Hitting F t N) (i : Fin M) : 1 ≤ #(marks N i) := by
  obtain ⟨B,e⟩ := p.cluster i
  obtain ⟨⟨j,a⟩,h,w⟩ := n B (by simp [e])
  have g : j = i := (in_strip.mp (e ▸ w)).1
  subst j
  exact card_pos.mpr ⟨a,by simp [marks,h]⟩

end
end EpsNets3D.Transversals.Bands
