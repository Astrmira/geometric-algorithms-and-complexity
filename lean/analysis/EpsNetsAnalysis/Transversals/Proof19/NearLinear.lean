module

public import EpsNetsAnalysis.Transversals.Proof19.GapPowers

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

/-- t 是 SoS 的阶，相应的总次数是 2t。两种坐标预算分别得到一组点集。 -/
theorem near_linear {δ : ℝ} (u : 0 < δ) (v : δ ≤ 1/2) (M : ℕ) :
    ∃ N t : ℕ, M ≤ N ∧ 0 < t ∧ (N:ℝ)^(1-δ) ≤ t ∧
      Gap N t (7003*bits N) (19*bits N) (δ*bits N/1000) ∧
      Gap N t (7801*bits N^2) 13 (δ*bits N/1000) := by
  obtain ⟨q,w,h⟩ := Nat.exists_infinite_primes M
  let k := q+1
  let t : ℕ := 2^(stretch δ*k)
  let N := total k t
  have p : 0 < k := Nat.succ_pos _
  have a : 0 < t := by unfold t;positivity
  have b := size_power p (stretch δ)
  have r := log_bound u v h.two_le b
  obtain ⟨_,_,z,y⟩ := counts p a
  obtain ⟨g,s⟩ := prime h a
  have e : 12*k+7 ≤ 19*bits N := by
    change k ≤ bits N at y
    omega
  exact ⟨N,t,w.trans ((Nat.le_succ q).trans z),a,degree_bound u v b,
    g.adjust r le_rfl e,s.adjust r le_rfl le_rfl⟩

end
end EpsNets3D.Transversals.Hard.Rate
