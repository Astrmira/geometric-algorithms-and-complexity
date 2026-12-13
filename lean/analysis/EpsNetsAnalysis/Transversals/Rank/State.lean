module

public import EpsNetsAnalysis.Transversals.Rank.Model

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

theorem State.X_pos (h : State E t) (s : S.card ≤ t) : 0 ≤ E (X S) := by
  simpa using h.psd (Low.monoX _ s)

theorem State.literals (h : State E t) (s : Low t f) (l : f^2=f) : 0 ≤ E f := by
  simpa only [l] using h.psd s

theorem State.zero_pair (h : State E t) (a : Low t f) (b : Low t g) (z : E (f^2)=0) :
    E (f*g) = 0 := by
  by_contra n
  let c := -(E (g^2)+1)/(2*E (f*g))
  have k : c*(2*E (f*g)) = -(E (g^2)+1) := div_mul_cancel₀ _ (by positivity)
  have l := h.psd ((a.smul c).add b)
  rw [show (c • f+g)^2 = (c^2) • (f^2)+(2*c) • (f*g)+g^2 from by
    ext;simp;ring] at l
  rw [map_add,map_add,map_smul,map_smul,smul_eq_mul,smul_eq_mul,z] at l
  linarith

theorem State.propagate (h : State E t) {M : Finset I → Act I}
    (e : ∀ S,Low S.card (M S)) (p : ∀ S,M S^2=M S) (q : ∀ S T,M S*M T=M (S∪T))
    (v : ∀ S : Finset I,S.card=k → E (M S)=0) (a : k ≤ t)
    (s : k ≤ S.card) (r : S.card ≤ k+t) : E (M S)=0 := by
  obtain ⟨T,l,g⟩ := exists_subset_card_eq s
  have b : (S \ T).card ≤ t := by rw [card_sdiff_of_subset l];omega
  have z := h.zero_pair ((e T).raise (g.le.trans a)) ((e _).raise b)
    (by rw [p,v T g])
  rw [q,union_comm,sdiff_union_of_subset l] at z
  exact z

theorem State.propagateX (h : State E t)
    (v : ∀ S : Finset I,S.card=k → E (X S)=0) (a : k ≤ t)
    (s : k ≤ S.card) (r : S.card ≤ k+t) : E (X S)=0 :=
  h.propagate (fun S => Low.monoX S le_rfl) X_idem X_mul v a s r

theorem miss_mul (S T : Finset I) : miss S * miss T = miss (S∪T) := by
  ext U
  simp [miss_apply,mul_ite]
  split_ifs <;> simp_all

theorem State.propagateY (h : State E t)
    (v : ∀ S : Finset I,S.card=k → E (miss S)=0) (a : k ≤ t)
    (s : k ≤ S.card) (r : S.card ≤ k+t) : E (miss S)=0 :=
  h.propagate Low.miss miss_idem miss_mul v a s r

end
end EpsNets3D.Transversals.Rank
