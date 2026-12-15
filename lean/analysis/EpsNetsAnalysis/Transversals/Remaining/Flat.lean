module

public import EpsNetsAnalysis.Transversals.Remaining.Blocks

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {r : ℝ}

theorem flat_entropy {I J : Type} [Fintype I] [Nonempty I] [Fintype J] (f : I → J)
    (inj : Function.Injective f) (e : Fintype.card I = Fintype.card J) :
    entropy (pushed (equidistributed I) f).mass ≤ 0 := by
  have qp := Fintype.card_pos (α:=I)
  have l : ∀ w, Fintype.card I * (univ.filter (fun i => f i = w)).card ≤ Fintype.card I := by
    intro w
    have a : (univ.filter (fun i => f i = w)).card ≤ 1 :=
      card_le_one.mpr fun _ u _ v => inj ((mem_filter.mp u).2.trans (mem_filter.mp v).2.symm)
    simpa using Nat.mul_le_mul_left (Fintype.card I) a
  have g := small_fibers f qp l
  rw [← e,div_self (by positivity),log_one] at g
  exact g

theorem flat_pieces (D : 1 ≤ d) (s : InScale d (h+1) r) :
    Realizes d (h+1) r 0 (r/2^d) := by
  have inj : Function.Injective (piecePoint (d:=d) (h:=h)) := by
    intro p q e
    apply piece_inj
    rw [← deep_id (piece_deep D p),e,deep_id (piece_deep D q)]
  apply witnesses _ pieceCell inj (piece_deep D) (flat_entropy _ piece_inj (piece_count d h))
  intro U hit
  have rp : 0 < r := zero_lt_one.trans_le s.1
  have all : univ ⊆ U.image Prod.fst := by
    intro u _
    have a : (Fintype.card (Piece d h):ℝ)/r ≤
        (univ.filter fun p : Piece d h => sqdist (piecePoint p) (pin u) < 1).card := by
      simp_rw [pin_hits D]
      rw [piece_mass,piece_count,Nat.cast_pow,Nat.cast_ofNat,div_le_iff₀ rp]
      exact s.2.2
    obtain ⟨p,v,b⟩ := hit _ _ zero_lt_one a
    exact mem_image.mpr ⟨p,v,(pin_hits D p u).mp b⟩
  have a := (card_le_card all).trans card_image_le
  rw [card_univ] at a
  have e := s.2.1
  rw [← piece_count,Fintype.card_prod,Nat.cast_mul,Fintype.card_fun (α:=Fin d) (β:=Fin 2),
    Fintype.card_fin,Fintype.card_fin,Nat.cast_pow,Nat.cast_ofNat] at e
  exact (div_le_iff₀ (by positivity)).mpr (e.trans
    (mul_le_mul_of_nonneg_right (Nat.cast_le.mpr a) (by positivity)))

theorem flat_zero (s : InScale d 0 r) : Realizes d 0 r 0 (r/2^d) := by
  have e : Fintype.card (Cube d 0) = 1 := by simp
  have uniq (i j : Cube d 0) : i = j := by
    funext a
    apply Fin.ext
    have l := (i a).isLt
    have u := (j a).isLt
    change (i a).val < 1 at l
    change (j a).val < 1 at u
    omega
  apply witnesses middle (id : Cube d 0 → Cube d 0) (fun {i j} _ => uniq i j)
    (fun i k => by simp only [middle,id]; constructor <;> linarith)
    (flat_entropy id Function.injective_id rfl)
  intro U hit
  let c : Cube d 0 := fun _ => ⟨0,by simp⟩
  have a (i : Cube d 0) : sqdist (middle i) (middle c) < 1 := by
    rw [uniq i c]; simp [sqdist]
  have l := s.1
  have b := s.2.1
  rw [e,Nat.cast_one] at b
  obtain ⟨i,u,_⟩ := hit (middle c) 1 zero_lt_one (by
    rw [filter_true_of_mem (fun i _ => a i),card_univ,e,Nat.cast_one,le_antisymm b l];norm_num)
  have t : 1 ≤ (U.card:ℝ) := by exact_mod_cast (show 1 ≤ U.card from card_pos.mpr ⟨i,u⟩)
  exact le_trans ((div_le_iff₀ (by positivity)).mpr
    (by rw [one_mul]; exact b.trans (one_le_pow₀ (by norm_num)))) t

theorem flat_all (D : 1 ≤ d) (s : InScale d h r) : Realizes d h r 0 (r/2^d) := by
  cases h with
  | zero => exact flat_zero s
  | succ _ => exact flat_pieces D s

end
end EpsNets3D.Transversals.GridEntropy
