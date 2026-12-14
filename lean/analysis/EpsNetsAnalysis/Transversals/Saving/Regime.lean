module

public import EpsNetsAnalysis.Transversals.Saving.Block

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


theorem Size.spare (e : Size z L) : log z ≤ (z:ℝ)^66 :=
  (log_le_sub_one_of_pos e.nz).trans ((sub_le_self _ zero_le_one).trans
    (le_self_pow₀ e.base (by decide)))

theorem Size.log_two (e : Size z L) : log 2 ≤ (z:ℝ)^66 :=
  (log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 2)).trans
    (by linarith only [e.large 66])

theorem Size.add_log (e : Size z L) : log ((L:ℝ)+1) ≤ 2*(z:ℝ)^66 := by
  have p := e.pos
  have m := log_le_log (by positivity) (show (L:ℝ)+1 ≤ 2*L by linarith [e.first])
  rw [log_mul (by norm_num) p.ne'] at m
  linarith only [m,e.low,e.log_two]

theorem Size.thin (e : Size z L) (p : 0 < w) (s : w ≤ z) :
    4*w*L ≤ exp ((z:ℝ)^401) := by
  have j := e.pos
  rw [←log_le_iff_le_exp (by positivity),log_mul (by positivity) j.ne',
    log_mul (by norm_num) p.ne']
  have v := (log_le_log p s).trans e.spare
  have q : log 4 ≤ 3 := by linarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 4)]
  linarith only [e.large 66,q,v,e.low,e.push (show 66 < 401 by decide)]

theorem Size.rare (e : Size z L) :
    261*(z:ℝ)^4*L^4 ≤ exp ((z:ℝ)^400) := by
  have j := e.pos
  have t := e.nz
  rw [←log_le_iff_le_exp (by positivity),log_mul (by positivity) (by positivity),
    log_mul (by norm_num) (by positivity),log_pow,log_pow]
  push_cast
  have q := log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 261)
  linarith only [e.large 66,q,e.spare,e.low,e.push (show 66 < 400 by decide)]

theorem Size.clock (e : Size z L) (u : block z ∣ L) :
    ∃ k j m T δ,TimeGrid.Schedule L k j m T ((z:ℝ)^4) ((z:ℝ)^400) ((z:ℝ)^401) δ := by
  obtain ⟨m,h⟩ := u
  have r := Nat.cast_pos.mp e.nz
  refine ⟨z^12,8*z^44,m,z^401,_,e.large _,by positivity,e.cmp (by decide),?_,rfl,
    ?_,by positivity,?_,?_⟩
  · push_cast;rw [←pow_mul]
  · push_cast;rw [←pow_mul]
  · push_cast;exact le_rfl
  · exact (mul_comm _ m).symm.trans h.symm

theorem Size.regime (e : Size z L) (u : block z ∣ L)
    (p : 0 < w) (s : w ≤ z) (t : log N ≤ L) :
    Cross.Regime N L L ((z:ℝ)^4) ((z:ℝ)^400) ((z:ℝ)^401) w ((z:ℝ)^100) := by
  refine ⟨e.clock u,e.pad (by decide),?_,p,e.thin p s,e.rare,t,le_rfl,e.first,
    by positivity,?_⟩
  · linarith only [e.log_two,e.cmp (show 66 ≤ 400 by decide),
      e.push (show 400 < 401 by decide),e.large 400]
  · rw [←pow_add]
    exact e.cmp (by decide)

end
end EpsNets3D.Transversals.Saving
