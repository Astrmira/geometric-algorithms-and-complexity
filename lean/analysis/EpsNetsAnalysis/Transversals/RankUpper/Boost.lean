module

public import EpsNetsAnalysis.Transversals.RankUpper.OnSet
public import EpsNetsAnalysis.Transversals.Rank.Missed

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

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

def deficit (k : ℕ) := Polynomial.X-C ((k:ℝ)+1)

theorem Relax.boost (h : Relax R t c E) (z : S.card < opt R) (l : Low d f)
    (v : S.card+d < t) :
    0 ≤ E (Rank.X S * val I (deficit S.card)*f^2) := by
  obtain ⟨j,g⟩ := misses.mp (show ¬Cover R S from fun a => z.not_ge a.opt_le)
  have q := (Low.monoX S le_rfl).mul l
  have e := line_le h.toState (subset_univ (req R j ∪ S)) q v
  rw [line_union g,line_univ,mul_pow,X_idem,add_mul,←mul_assoc (line S),internal,
    smul_mul_assoc,map_add,map_smul,smul_eq_mul] at e
  have a := h.cover j q v
  rw [demand,sub_mul,mul_pow,X_idem,one_mul,map_sub] at a
  rw [show Rank.X S * val I (deficit S.card)*f^2 =
    cost*(Rank.X S*f^2) - ((S.card:ℝ)+1) • (Rank.X S*f^2) by
      ext;simp [deficit,val,cost];ring,map_sub,map_smul,smul_eq_mul]
  linarith

def boost (j : ℕ) (q : Polynomial ℝ) := choosePoly j * deficit j * q^2

theorem Relax.boost_slice (h : Relax R t c E) (u : k < opt R) (v : k+P.natDegree < t) :
    0 ≤ E (val I (Rank.boost k P)) := by
  rw [Rank.boost,val_mul,val_mul,val_pow,val_choose,sum_mul,sum_mul,map_sum]
  apply sum_nonneg
  intro S l
  have i : S.card=k := (mem_powersetCard.mp l).2
  rw [←i] at u v ⊢
  exact h.boost u (val_low le_rfl) v

end
end EpsNets3D.Transversals.Rank
