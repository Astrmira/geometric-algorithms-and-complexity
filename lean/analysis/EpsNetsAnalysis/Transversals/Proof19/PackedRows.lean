module

public import EpsNetsAnalysis.Transversals.Proof19.PackedOptimum

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Packing
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {n i j t a h : ℕ} {S : Finset ℕ} {e : List ℕ} {G : List (List ℕ)}

def sorted (G : List (List ℕ)) :=
  decide G.Nodup && G.all (fun e => decide (e.Pairwise (· < ·)))

theorem clean {k : ℕ} (v : legal n k G = true) (u : sorted G = true) :
    Function.Injective (req (family n G)) := by
  have b (j : Fin G.length) : (∀ i ∈ G.get j, i<n) ∧ (G.get j).Nodup := by
    have h := List.all_eq_true.mp v _ (G.get_mem j)
    simp only [Bool.and_eq_true, List.all_eq_true,decide_eq_true_eq,beq_iff_eq] at h
    exact h.1
  simp only [sorted,Bool.and_eq_true,List.all_eq_true,decide_eq_true_eq] at u
  have e (j : Fin G.length) (a : ℕ) :
      a ∈ G.get j ↔ ∃ x ∈ req (family n G) j, x.val = a := by
    constructor
    · intro h; exact ⟨⟨a,(b j).1 a h⟩,mem_req.mpr h,rfl⟩
    rintro ⟨x,p,rfl⟩
    exact (mem_req (R:=family n G) (j:=j) (i:=x)).mp p
  intro i j p
  apply u.1.get_inj_iff.mp
  apply List.Perm.eq_of_pairwise (fun _ _ _ _ l r => (lt_asymm l r).elim)
    (u.2 _ (G.get_mem i)) (u.2 _ (G.get_mem j))
  apply (List.perm_ext_iff_of_nodup (b i).2 (b j).2).mpr
  intro a
  rw [e,e,p]

def Example (n k m t : ℕ) (p : ℝ) (G : List (List ℕ)) :=
  G.length = m ∧
  (∀ j, (req (family n G) j).card = k) ∧ Function.Injective (req (family n G)) ∧
  opt (family n G) = t ∧
  (∃ E, Relax (family n G) 1 true E ∧ E cost = n*p) ∧
  (∃ f : Guard.Sites (Fin n) (Fin G.length) → ℝ × Space (2*k+1),
     Hyp.Configuration f ∧ opt (Guard.tests f) = t+1 ∧
       ∃ E, Relax (Guard.tests f) 1 true E ∧ E cost = n*p+1)

theorem example_of {k m : ℕ} {p : ℝ} (z : 0 < n) (a : 3 ≤ k) (y : G.length = m)
    (v : legal n k G = true) (s : sorted G = true) (o : opt (family n G) = t)
    (l : 0 ≤ p) (r : p ≤ 1) (g : 1 ≤ p*k) : Example n k m t p G := by
  let : NeZero n := ⟨z.ne'⟩
  have h := legal_card v
  have u := clean v s
  have b := Affine.valid (R:=family n G) l r (fun j => (h j).symm ▸ a)
    (fun j => by rw [h];exact g)
  have d : (Affine.dilute p : Exp (Fin n)) cost = n*p := by
    rw [Affine.price,Fintype.card_fin,mul_comm]
  obtain ⟨f,e⟩ := Curve.hyperbolic (fun j => (h j).le) u
  have w : Solvable (family n G) := by
    intro j
    obtain ⟨i,t⟩ := card_pos.mp (show 0 < (req (family n G) j).card by rw [h];omega)
    exact ⟨i,mem_req.mp t⟩
  obtain ⟨q,E,m,c⟩ := Guard.carried w e b
  rw [o] at q
  exact ⟨y,h,u,o,⟨_,b,d⟩,_,e.toConfiguration,q,E,m,c.trans (by rw [d])⟩

end
end EpsNets3D.Transversals.Hard.Packing
