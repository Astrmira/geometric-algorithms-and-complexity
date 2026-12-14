module

public import EpsNetsAnalysis.Transversals.Remaining.BandHermite
public import EpsNetsAnalysis.Transversals.Remaining.BandSigns

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def slope (K i j l u v w a : ℝ) :=
  coeff K i j * ((l+u)*(K*a^2/(i-j)^2) + bump.peak0 l u * (a/(i-j))) +
  coeff K j i * ((v+w)*(K*a^2/(j-i)^2) + bump.peak0 v w * (a/(j-i)))

theorem cut_val (K i j l u v w d a : ℝ) (h : i ≠ j) :
    value 0 (cut K i j l u v w d) (site K i (d*a)) =
      d^2 * (coeff K i j * peak l u a + d * slope K i j l u v w a) := by
  rw [cut,value,plus_apply,← add_assoc,← value,val_contact,plus_apply,bump,bump]
  simp only [plus_apply, sm_apply, deriv_self K i j _ h,deriv_other K i j,
    knot_self K i j _ h,knot_other K i j]
  unfold slope peak bump.peak0
  ring

theorem cut_first {K i j : ℝ} (h : i ≠ j) (c : 0 < coeff K i j) {l u a : ℕ}
    (w : l ≤ u) (y z : ℝ) : ∀ᶠ d in 𝓝[>] (0:ℝ),
      Strict (¬(l ≤ a ∧ a ≤ u)) (value 0 (cut K i j l u y z d) (site K i (d*a))) := by
  let f := fun d : ℝ => coeff K i j * peak l u a + d * slope K i j l u y z a
  have b : Strict (¬(l ≤ a ∧ a ≤ u)) (f 0) := by
    simpa only [f,zero_mul,add_zero] using (peak_strict w).mul c
  filter_upwards [b.later (f:=f) (by unfold f;fun_prop),self_mem_nhdsWithin] with d p s
  rw [cut_val _ _ _ _ _ _ _ _ _ h]
  exact p.mul (sq_pos_of_pos (show 0 < d from s))

theorem cut_miss {K i j k : ℝ} (g : k ≠ i) (h : k ≠ j) (l u v w a : ℝ) :
    ∀ᶠ d in 𝓝[>] (0:ℝ), 0 < value 0 (cut K i j l u v w d) (site K k (d*a)) := by
  apply stays_pos
  · simp only [value,q,cut,plus,sm,bump,Form.atPt,site]
    fun_prop
  · simp only [cut,value,plus_apply,bump,sm_apply,zero_mul,zero_pow (by decide : 2 ≠ 0),add_zero]
    rw [← value,val_curve]
    exact mul_pos (sq_pos_of_ne_zero (sub_ne_zero.mpr g)) (sq_pos_of_ne_zero (sub_ne_zero.mpr h))

end
end EpsNets3D.Transversals.Bands
