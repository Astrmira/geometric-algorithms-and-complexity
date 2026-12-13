module

public import EpsNetsAnalysis.Transversals.Rank.Estimate
public import EpsNetsAnalysis.Transversals.Rank.Penalty
public import EpsNetsAnalysis.Transversals.Rank.Value

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {A : Finset ℕ} {s : ℕ → ℕ} {r : ℕ → ℝ} {L : ℝ}

def lawAt (I : Type) [Fintype I] (k l : ℕ) (A : Finset ℕ) (s : ℕ → ℕ) (r : ℕ → ℝ) :=
  mix (avg (slice I l)) A (fun j => avg (slice I (s j))) (payment k l A s r)

theorem Nodes.law (h : Nodes (Fintype.card I) k l A s r) :
    Law (lawAt I k l A s r) :=
  mix_law (avg_law (slice_ne I (h.base.le.trans h.fits)))
    (fun j t => avg_law (slice_ne I (h.cap j t))) h.pays

theorem Nodes.pseudo (h : Nodes (Fintype.card I) k l A s r)
    (q : 2*A.card < Fintype.card I-k+1) (c : Bool) :
    Relax (sym I k) A.card c (lawAt I k l A s r) := by
  apply h.law.relax
  · intro j f d a b
    rw [req_sym,lawAt,mix_apply]
    apply div_nonneg _ (mass_pos h.pays).le
    have v : (univ\j.val).card = k-1 := by
      rw [card_sdiff_of_subset (subset_univ _),card_univ,j.property]
      have := h.fits;omega
    have m := h.estimate v a b
    refine neg_le_iff_add_nonneg'.mp ?_
    have p := neg_le_neg (penalty j.val l f)
    rw [neg_neg] at p
    apply (p.trans m).trans
    apply sum_le_sum
    intro i u
    exact mul_le_mul_of_nonneg_left (gains j (by have := h.base;omega) h.fits _ _) (h.pays _ u)
  intro j
  rw [req_sym,j.property]
  exact q

theorem Nodes.objective (h : Nodes (Fintype.card I) k l A s r) :
    lawAt I k l A s r cost - k =
    ((l:ℝ)-k+scale A s l r ^2) / (1+∑ i ∈ A,payment k l A s r i) := by
  rw [lawAt,mix_apply,layer_cost (h.base.le.trans h.fits)]
  let w := payment k l A s r
  have p : (∑ i ∈ A,w i * avg (slice I (s i)) cost) =
      scale A s l r^2 + (k:ℝ) * ∑ i ∈ A,w i := by
    rw [sq]
    nth_rw 2 [scale]
    rw [mul_sum,mul_sum,←sum_add_distrib]
    refine sum_congr rfl fun i t => ?_
    rw [layer_cost (h.cap i t)]
    have g := h.fee i t
    unfold w payment
    field_simp
    ring
  rw [p]
  have v : 0 < 1+∑ i ∈ A,w i := mass_pos h.pays
  change ((l:ℝ)+(scale A s l r^2+(k:ℝ)*∑ i ∈ A,w i))/(1+∑ i ∈ A,w i)-k=_
  dsimp only [w] at v ⊢
  field_simp
  ring

theorem Nodes.lower (h : Nodes (Fintype.card I) k l A s r)
    (q : 2*A.card < Fintype.card I-k+1) (c : Bool)
    (e : scale A s l r ^ 2 < (k:ℝ)-l) :
    A.card < level (sym I k) c := by
  apply failure (h.pseudo q c)
  rw [sym_opt I (by have := h.base;omega) h.fits,←sub_neg, h.objective]
  exact div_neg_of_neg_of_pos (by linarith) (mass_pos h.pays)

end
end EpsNets3D.Transversals.Rank
