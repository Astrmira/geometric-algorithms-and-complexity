module

public import EpsNetsAnalysis.Transversals.Remaining.LayerConclusion
public import EpsNetsAnalysis.Transversals.Proof17.Thinning
public import EpsNetsAnalysis.Transversals.Proof17.MonotoneLoss
public import EpsNetsAnalysis.Transversals.Remaining.RecordNavigation

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

theorem threshold_range (z : Bool) {k : ℕ} (l : 6 ≤ k) : threshold z k ∈ Set.Icc (0:ℝ) 1 := by
  have q := threshold_pos z (show 0 < k by omega)
  have p : (6:ℝ) ≤ k := by exact_mod_cast l
  refine ⟨q.le,?_⟩
  unfold threshold
  split <;> rw [div_le_iff₀ (by positivity)] <;> linarith

theorem Spatial.common [Fintype J] (s : Spatial R)
    {q : ℝ} (lo : q ∈ Set.Icc (0:ℝ) 1) (d : Rich R p q) : SampleLaw R p q := by
  obtain ⟨v,g,u⟩ := s.smooth
  obtain ⟨b,μ,i,t,y⟩ := get_samples v p
  exact ⟨μ,i,y.envelope u Fan.euler Prefix.shallow t g d lo,Small.start g u (y.height u Fan.euler)⟩

theorem Spatial.sampling [Fintype J] (s : Spatial R)
    (z : Bool) : Sampling R z :=
  fun l _ _ e => s.common (threshold_range z l) e

theorem Spatial.bound [Fintype J] [Nonempty J] (s : Spatial R)
    (hi : opt R ≤ 12) (ok : Solvable R) : gap R < 122/25 :=
  s.upper hi ok (s.sampling true) (fun S => (s.residual S).sampling false)

/-- 加权半空间的原命题。候选点可以有零质量，测试不必互异。 -/
theorem Spatial.weighted [Fintype J] (s : Spatial R) (hi : opt R ≤ 12)
    {q : ℝ} (pos : 0 < q) (b : Rich R p q) :
    q * (opt R : ℝ) < 122/25 ∧
    ∃ T : Finset I, Cover R T ∧ T.card = opt R ∧ q * (T.card : ℝ) < 122/25 := by
  have k : q * (opt R : ℝ) < 122/25 := by
    rw [mul_comm]
    exact s.refined hi (s.sampling true)
      (fun S => (s.residual S).sampling false) b
  obtain ⟨T,c,n⟩ := (b.solvable pos).attains
  exact ⟨k,T,c,n,by rwa [n]⟩

/-- 三维计数、浅层面数和小样本独立集均已证明。几何抽样、删点、矩不等式、两轮费用估计和十二点界全部在此合流。 -/
theorem records_upper [Nonempty I] {v : I → Space 3} (ok : Valid v) : gap (Eucl v) < 122/25 :=
  (spatial_eucl ok).bound (Kissing.small_budget ok) ok.solvable

end
end EpsNets3D.Transversals.Records
