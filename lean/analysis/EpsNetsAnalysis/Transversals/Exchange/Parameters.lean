module

public import EpsNetsAnalysis.Transversals.Exchange.Size
public import EpsNetsAnalysis.Transversals.Exchange.Grow

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {B : ℝ} {N : ℕ}

theorem parameters (h : 2 ≤ B) :
    ∀ᶠ N : ℕ in atTop,0 < N ∧ 0 < log (N:ℝ) ∧
      ∃ (t : ℝ) (H d : ℕ),Scale H t ∧ risk H ≤ 1/32 ∧ 1 ≤ t ∧ 0 < d ∧
        (∃ i : ℕ,H=2^i) ∧ 16384*(log N)^B < H ∧ log H ≤ factor B*t ∧
        2*t*exp t*log H ≤ d ∧ (4*H^8)^d ≤ N ∧ log N ≤ d*(32*factor B*t) := by
  obtain ⟨K,k⟩ := eventually_atTop.mp low_risk
  have f : Tendsto (fun N : ℕ => log (N:ℝ)) atTop atTop :=
    tendsto_log_atTop.comp tendsto_natCast_atTop_atTop
  have q : Tendsto (fun N : ℕ => log (log (N:ℝ))) atTop atTop := tendsto_log_atTop.comp f
  have l := factor_lb h
  filter_upwards [eventually_gt_atTop 0,f.eventually (eventually_gt_atTop 0),
    q.eventually (eventually_ge_atTop (8*(K+65536*factor B)))] with N p v w
  let t := log (log (N:ℝ))/8
  have a : 1 ≤ t := by
    unfold t
    linarith only [l,w,Nat.cast_nonneg (α:=ℝ) K]
  have m : 65536*factor B ≤ exp t := by
    have u : K+65536*factor B ≤ t := by unfold t;linarith only [w]
    linarith only [u,add_one_le_exp t,Nat.cast_nonneg (α:=ℝ) K]
  have e : log (log N)=8*t := by unfold t;ring
  obtain ⟨H,y,g,j,i⟩ := size_choice h v e a (by linarith only [l,m])
  obtain ⟨d,b,r,o,z⟩ := depth_range l a m (log_relation v e)
  have c : K ≤ H := by
    have u : K+65536*factor B ≤ t := by unfold t;linarith only [w]
    exact_mod_cast (show (K:ℝ) ≤ H by
      linarith only [u,g.margin,add_one_le_exp t,l,exp_pos t])
  refine ⟨p,v,t,H,d,g,k _ c,a,b,y,i,j,?_,?_,z⟩
  · exact (mul_le_mul_of_nonneg_left j (by positivity)).trans r
  exact cube_size (Nat.cast_pos.mpr p) g j (by linarith only [o])

end
end EpsNets3D.Transversals.Exchange
