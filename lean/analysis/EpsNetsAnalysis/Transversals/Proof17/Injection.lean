module

public import EpsNetsAnalysis.Transversals.Proof17.Anisotropic

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A] [Fintype B] [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

omit [Fintype A] [Fintype B] in
theorem Gallery.pair (G : Gallery A B d) (i : B) :
    (G.lower i).val + (G.upper i).val = (G.tile i).val := by
  rw [Gallery.upper,sdiff_val,add_comm,Multiset.sub_add_cancel (val_le_iff.mpr (G.sub i))]

theorem nondegenerate (h : Stress G θ d V) (v : ∀ i, V (G.tile i).val ≠ 0) (k : ℕ) :
    Function.Injective (combine (fun i j : G.row k =>
      V ((G.lower i.val).val + (G.upper j.val).val))) := by
  apply triangular (fun i => G.flip.height i.val)
  · intro i;rw [G.pair];apply v
  intro i j n t
  have l : (G.lower i.val).val.card + (G.upper j.val).val.card = d := by
    change (G.lower i.val).card + (G.upper j.val).card = d
    have p := G.upper_size j.val
    rw [j.property] at p
    rw [i.property,add_comm,p]
  obtain ⟨b,a⟩ := h.face _ (by rw [Multiset.card_add];exact l) t
  rw [Multiset.toFinset_add,val_toFinset,val_toFinset] at a
  have u := G.up (subset_union_left.trans a)
  have w := G.down (i:=j.val) (subset_union_right.trans a)
  have lt : G.height i.val < G.height j.val := by
    rcases u with i'|i' <;> rcases w with j'|j'
    · exact (n (Subtype.ext (i'.trans j'.symm))).elim
    · rwa [i']
    · rwa [j']
    exact i'.trans j'
  change univ.sup G.height - G.height j.val < univ.sup G.height - G.height i.val
  have := le_sup (f:=G.height) (mem_univ j.val)
  omega

theorem zero_ext {L : A → K} {c : G.row k → K} (h : Stress G θ d V)
    (q : FreeCols θ) (t : k < d)
    (z : ∀ j : G.row (k+1), extend V L (fun i : G.row k => (G.lower i.val).val)
      c (G.upper j.val).val = 0) :
    ∀ M : Multiset A, M.card+(k+1)=d →
      extend V L (fun i : G.row k => (G.lower i.val).val) c M = 0 := by
  let D := fun i : G.row k => (G.lower i.val).val
  have sh : Stress G.flip θ (d-(k+1)) (extend V L D c) :=
    extended (G:=G.flip) ⟨h.face,h.balance⟩ L D c (fun i => by
      change (G.lower i.val).card+1+(d-(k+1)) = d
      rw [i.property];omega)
  have y (i) (n : (G.flip.lower i).card = d-(k+1)) :
      extend V L D c (G.flip.lower i).val = 0 := by
    have b := G.upper_size i
    change (G.upper i).card = _ at n
    exact z ⟨i,by omega⟩
  exact fun M n => detect q sh y M (by omega)

theorem row_bound [CharP K 2] {L : A → K} (q : FreeCols θ) (f : Fresh θ L)
    (h : Stress G θ d V) (v : ∀ i, V (G.tile i).val ≠ 0) (t : 2*k < d) :
    Fintype.card (G.row k) ≤ Fintype.card (G.row (k+1)) := by
  let D := fun i : G.row k => (G.lower i.val).val
  let M (i : G.row k) (j : G.row (k+1)) := ∑ a, L a * V (D i + {a} + (G.upper j.val).val)
  have a : Function.Injective (combine M) := by
    rw [injective_iff_map_eq_zero]
    intro c e
    have u := zero_ext (k:=k) (L:=L) (c:=c) h q (by omega) (fun j => congrFun e j)
    refine (injective_iff_map_eq_zero _ |>.mp (nondegenerate h v k)) c ?_
    funext j
    exact pullback q f h v t (D:=D) (c:=c) (fun i => i.property) u (G.upper j.val).val
      (by have z := G.upper_size j.val;rw [j.property] at z;exact z)
  simpa only [Module.finrank_pi] using LinearMap.finrank_le_finrank_of_injective a

end
end EpsNets3D.Transversals.Records.Stair
