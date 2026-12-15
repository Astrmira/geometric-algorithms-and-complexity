module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorRace
public import EpsNetsAnalysis.Transversals.Remaining.AnchorSplit
public import EpsNetsAnalysis.Transversals.Remaining.DrawProfile

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open MeasureTheory
variable {t : ℕ} {w : I → E} {q : ℝ} {h : 0 < t} {u v : Trial I → ℝ}

theorem trials_le (m : ∀ D, D.site = w → u D ≤ v D) :
    trials w p q h u ≤ trials w p q h v :=
  Law.avg_le _ fun _ => Law.avg_le _ fun _ => m _ rfl

theorem trials_add (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (u v : Trial I → ℝ) :
    trials w p q h (fun D => u D + v D) = trials w p q h u + trials w p q h v := by
  simp only [trials,Law.avg_add]

theorem trials_scale (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (a : ℝ) (u : Trial I → ℝ) :
    trials w p q h (fun D => a * u D) = a * trials w p q h u := by
  simp only [trials,Law.avg_mul]

theorem trials_const (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (a : ℝ) :
    trials w p q h (fun _ => a) = a := by simp only [trials,Law.avg_const]

theorem Samples.race {v : Cloud I} {b : Frame v} {μ : Measure ℝ}
    (s : Samples v b p μ) (gp : Regular v) (eu : Euler3) (q : ℝ)
    (ht : 2 ≤ t) (h : 0 < t) (r : ℕ) :
    Tendsto (fun n => trials (v n) (divided p n) q h (fun D =>
      D.race (divided p n) (r+2))) rising (𝓝 (avg μ (profile t (r+3)))) := by
  have top := s.sep gp eu t (r+3) ht (by omega)
  have bot := top.sub (goes_down (Fin (r+2)))
  rw [sub_zero] at bot
  refine bot.squeeze top (fun n => ?_) (fun n => ?_)
  · rw [sub_le_iff_le_add,separation_mean (divided p n) (v n) q h (r+2),
      ← trials_const (v n) (divided p n) q h (errorRate _ n),← trials_add]
    exact trials_le fun D e => race_close _ D (e.symm ▸ gp n) _
  · rw [separation_mean (divided p n) (v n) q h (r+2)]
    exact trials_le fun D _ => D.race_le _ _

end
end EpsNets3D.Transversals.Records
