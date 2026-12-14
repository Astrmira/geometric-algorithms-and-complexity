module

public import EpsNetsAnalysis.Transversals.RectDual.Route
public import EpsNetsAnalysis.Transversals.RectDual.Replica

@[expose] public section

namespace EpsNets3D.Transversals.RectDual
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Multi Real
variable {α ρ : Type} {R : ρ → α → Prop} {N r m n d k : ℕ} {t : ℝ}


abbrev Sample (N : ℕ) := Sites (fun _ : Rect => True) N

def demand (P : Sample N) (r : ℕ) := tau test P r

theorem admit (N : ℕ) : Nonempty (Sample N) := by
  let U := labels 1 ×ˢ range N
  have a : N ≤ (U.image (replica 1)).card := by
    have u : 0 < (labels 1).card := card_pos.mpr ⟨(0,0,0),by simp⟩
    rw [card_image_of_injOn (injective ..),card_product,card_range]
    exact Nat.le_mul_of_pos_left _ u
  obtain ⟨P,_,m⟩ := exists_subset_card_eq a
  exact ⟨⟨P,m,fun _ _ => trivial⟩⟩

theorem slots_lower (p : 0 < N) {L V : ℕ} (u : m*L ≤ 2*N) (v : 2*r ≤ N)
    (c : N ≤ V*m+r) : L ≤ 4*V := by
  have e : N ≤ 2*(V*m) := by omega
  have t : N*L ≤ 4*V*N := calc
    _ ≤ 2*(V*m)*L := Nat.mul_le_mul_right _ e
    _ = 2*V*(m*L) := by ring
    _ ≤ 2*V*(2*N) := Nat.mul_le_mul_left _ u
    _ = 4*V*N := by ring
  rw [Nat.mul_comm N L] at t
  exact Nat.le_of_mul_le_mul_right t p

theorem lower_grid (p : 0 < N) (z : 0 < r) (u : 2^d*r ≤ N) (D : 1 ≤ d) :
    min N (labels d).card ≤ 4*peak (demand (N:=N)) r := by
  obtain ⟨m,c,b⟩ := copies N (show 0 < (labels d).card from card_pos.mpr ⟨(0,0,0),by simp⟩)
  obtain ⟨L,h,v⟩ := exists_subset_card_eq
    (show N ≤ (labels d ×ˢ range m).card by rwa [card_product,card_range])
  let _ : DecidableEq Rect := fun _ _ => Classical.propDecidable _
  let P := L.image (replica d)
  have inj := (injective d m).mono h
  have e : P.card=N := (card_image_of_injOn inj).trans v
  let W : Sample N := ⟨P,e,fun _ _ => trivial⟩
  obtain ⟨V,f,a⟩ := Grid.least test (by positivity : 0 < (r:ℝ)/N)
    (card_pos.mp (p.trans_eq e.symm))
  have q : V.card ≤ peak (demand (N:=N)) r := by
    rw [a]
    have t := (sites test (fun _ => True) p (I:={r}) (by simpa using z)).bounded
      (mem_singleton_self _)
    exact le_csSup t ⟨W,rfl⟩
  apply le_trans _ (Nat.mul_le_mul_left 4 q)
  have j : 2*(2^(d-1)*r) ≤ N := by
    rw [←mul_assoc,←pow_succ',Nat.sub_add_cancel D]
    exact u
  exact slots_lower p b j (count_slots (R:=test) (r:=r) (V:=V) h v inj D p (q:=sample)
    (fun i _ a _ => replica_iff d i a) f)

theorem lower (p : 0 < N) (z : 0 < r) (v : 4 ≤ (N:ℝ)/r) :
    Grid.profile N (N/(r:ℝ))/64 ≤ peak (demand (N:=N)) r := by
  obtain ⟨d,l,c,_,m⟩ := Grid.near v
  have a : (2:ℝ)^d ≤ (N:ℝ)/r := by linarith
  rw [le_div_iff₀ (by positivity)] at a
  have h := lower_grid p z (by exact_mod_cast a : 2^d*r ≤ N) l
  have w : log ((N:ℝ)/r) ≤ lg ((N:ℝ)/r) := by
    unfold lg
    rw [le_div_iff₀ (log_pos (by norm_num))]
    exact mul_le_of_le_one_right (log_nonneg (by linarith)) (by linarith [log_two_lt_d9])
  have y : (min N (labels d).card:ℕ) ≤ (4:ℝ)*peak (demand (N:=N)) r := by exact_mod_cast h
  rw [Nat.cast_min] at y
  unfold Grid.profile
  rcases le_total (N:ℝ) (labels d).card with e|e
  · rw [min_eq_left e] at y
    apply le_trans (div_le_div_of_nonneg_right (min_le_left ..) (by norm_num : (0:ℝ) ≤ 64))
    linarith [Nat.cast_nonneg (α:=ℝ) N]
  rw [min_eq_right e] at y
  apply le_trans (div_le_div_of_nonneg_right (min_le_right ..) (by norm_num : (0:ℝ) ≤ 64))
  linarith only [m,y,mul_le_mul_of_nonneg_left w (by positivity : 0 ≤ (N:ℝ)/r)]


end
end EpsNets3D.Transversals.RectDual
