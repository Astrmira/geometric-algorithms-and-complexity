module

public import EpsNetsAnalysis.Transversals.Budget16.Source
public import EpsNetsAnalysis.Transversals.Dyadic16.Bound

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

open Fusion16 Polar16

def scale (d : ℕ) (w : ℝ) := (d:ℝ)*min (d:ℝ) (log w)

theorem bounded (d : ℕ) (w : ℝ) :
    BddAbove (Navigation16.free (fun n => sourceValues d n w)) := by
  refine ⟨kappa d,?_⟩
  rintro _ ⟨n,h,P,v,i,_,rfl⟩
  let _ : Nontrivial (Fin n) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rwa [Fintype.card_fin])
  let _ := dest_nonempty v
  exact (shifted i v).gap_le

theorem member [Fintype V] [Nonempty V] {X : V → Space d}
    (u : Function.Injective X) (v : Valid X) (h : lp (Eucl X) ≤ w) :
    gap (Eucl X) ∈ Navigation16.free (fun n => sourceValues d n w) := by
  obtain ⟨P,g,_,_,b,c⟩ := insert_source u v
  have a := Fintype.card_pos (α:=V)
  exact ⟨_,by omega,P,0,g,c.le.trans h,by rw [gap,b,c,gap]⟩

theorem small (a : 0 < d) (b : 2 ≤ w) :
    ∃ x ∈ Navigation16.free (fun n => sourceValues d n w), 1 ≤ x := by
  obtain ⟨P,v,i,_,_,t,_⟩ := collinear (N:=2) a le_rfl
  have s := (shifted i v).solvable
  have c : Fintype.card (Dest v) ≤ 2 :=
    (Fintype.card_le_of_injective _ Subtype.val_injective).trans_eq (Fintype.card_fin _)
  have q : lp (fromSite P v) ≤ w :=
    s.lp_opt.trans ((Nat.cast_le.mpr (s.cap.trans c)).trans (by simpa))
  exact ⟨_,⟨2,le_rfl,P,v,i,q,rfl⟩,t⟩

theorem dyadic (p : 1 ≤ k) (q : k ≤ h) (u : 20*h+2 ≤ d) (b : (2:ℝ)^k ≤ w) :
    (h:ℝ)*(k+3)/8 ≤ worst d w := by
  obtain ⟨P,i,v,_,f,z⟩ := Dyadic16.source p q u
  let _ : Nonempty (Dyadic16.Rows h k) := Fintype.card_pos_iff.mp (Dyadic16.positive (p.trans q) p)
  exact z.trans (le_csSup (bounded d w) (member i v (f.trans b)))

theorem scale_low (a : 0 < d) (b : 2 ≤ w) : 1/2 ≤ min (d:ℝ) (log w) := by
  have v : (1:ℝ) ≤ d := by exact_mod_cast a
  exact le_min (by linarith) (log_floor.trans (log_le_log zero_lt_two b))

theorem lower (a : 0 < d) (b : 2 ≤ w) : scale d w / 20000 ≤ worst d w := by
  by_cases g : d < 25
  · obtain ⟨x,h,z⟩ := small a b
    refine le_trans ?_ (z.trans (le_csSup (bounded d w) h))
    unfold scale
    have q : (d:ℝ) ≤ 25 := by exact_mod_cast g.le
    linarith only [mul_le_mul_of_nonneg_left (min_le_left (d:ℝ) (log w))
      (Nat.cast_nonneg d),pow_le_pow_left₀ (Nat.cast_nonneg _) q 2]
  let h := d/25
  have t : 1 ≤ h := by unfold h;omega
  have c : 20*h+2 ≤ d := by unfold h;omega
  have u : (d:ℝ) ≤ 50*h := by exact_mod_cast (show d ≤ 50*h by unfold h;omega)
  let l := ⌊log w / log 2⌋₊
  have p : 0 < log 2 := by linarith [log_floor]
  have q : 1 ≤ log w / log 2 := (one_le_div p).mpr (log_le_log zero_lt_two b)
  have o : 1 ≤ l := Nat.le_floor (by simpa using q)
  let k := min h l
  have i : 1 ≤ k := le_min t o
  have r : (2:ℝ)^k ≤ w := by
    apply (log_le_log_iff (by positivity) (by linarith)).mp
    rw [log_pow]
    exact (le_div_iff₀ p).mp ((Nat.cast_le.mpr (min_le_right h l)).trans
      (Nat.floor_le (zero_le_one.trans q)))
  refine le_trans ?_ (dyadic i (min_le_left ..) c r)
  have x : min (d:ℝ) (log w) ≤ 50*k := by
    by_cases y : h ≤ l
    · rw [show k=h from min_eq_left y]
      exact (min_le_left ..).trans u
    rw [show k=l from min_eq_right (le_of_not_ge y)]
    have z : log w < ((l:ℝ)+1)*log 2 := (div_lt_iff₀ p).mp (Nat.lt_floor_add_one _)
    have v : 1 ≤ (l:ℝ) := by exact_mod_cast o
    refine (min_le_right ..).trans ?_
    nlinarith [log_two_lt_d9]
  unfold scale
  have n := mul_le_mul u x ((by norm_num : (0:ℝ)≤1/2).trans (scale_low a b)) (by positivity)
  linarith only [n,Nat.cast_nonneg (α:=ℝ) h]

end
end EpsNets3D.Transversals.Budget16
