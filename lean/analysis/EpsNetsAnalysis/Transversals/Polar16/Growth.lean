module

public import EpsNetsAnalysis.Transversals.Polar16.Binary
public import EpsNetsAnalysis.Transversals.Fusion16.Place
public import EpsNetsAnalysis.Transversals.Polar16.Volume

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


theorem binary_kappa (p : 0 < m) (l : 2*m ≤ d) : (32/25:ℝ)^m ≤ kappa d := by
  obtain ⟨S,u,v⟩ := matching_code m
  obtain ⟨e⟩ : Nonempty (Fin (2*m) ↪ Fin d) := Function.Embedding.nonempty_of_card_le (by simpa)
  let P (i : ↥S) := Fusion16.place e (binary i.val)
  have h : Valid P := by
    intro i c
    have a := congrArg (fun x : Space d => x (e ⟨0,by omega⟩)) c
    dsimp only [P] at a
    rw [Fusion16.at_place] at a
    unfold binary at a
    split at a <;> norm_num at a
  obtain ⟨C,b,f⟩ := h.solvable.attains
  have g : C=univ := by
    apply eq_univ_of_forall
    intro i
    obtain ⟨j,t,o⟩ := b i
    by_cases a : j=i
    · exact a ▸ t
    have w := v j.val j.property i.val i.property (Subtype.val_injective.ne a)
    unfold Eucl edge P at o
    rw [Fusion16.place_inner,Fusion16.place_sq] at o
    unfold margin at w
    linarith
  rw [g,card_univ,Fintype.card_coe] at f
  exact u.trans (Nat.cast_le.mpr (f.le.trans h.kissing))

def growth := log (32/25 : ℝ)
theorem growth_pos : 0 < growth := log_pos (by norm_num)

theorem exponential (p : 6 ≤ d) :
    (d:ℝ)*(growth/3) ≤ log (kappa d) := by
  have z : (0:ℝ) < (32/25:ℝ)^(d/2) := by positivity
  have u := log_le_log z (binary_kappa (by omega) (show 2*(d/2) ≤ d by omega))
  rw [log_pow] at u
  have e : (d:ℝ) ≤ 3*((d/2:ℕ):ℝ) := by exact_mod_cast (show d ≤ 3*(d/2) by omega)
  refine le_trans ?_ u
  change _ ≤ _ * growth
  linarith only [mul_le_mul_of_nonneg_right e growth_pos.le]

theorem exponential_cap (p : 0 < d) :
    log (kappa d) ≤ (d:ℝ)*log 3 := by
  have u := log_le_log ((show 0 < (d:ℝ) by positivity).trans_le (axes d)) (volume_kappa d)
  rwa [log_pow] at u

end
end EpsNets3D.Transversals.Polar16
