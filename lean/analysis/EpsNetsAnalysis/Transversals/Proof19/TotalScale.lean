module

public import EpsNetsAnalysis.Transversals.Proof19.PowerBounds

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

theorem length_scale (p : 0 < k) : Fits k 50 (Sample.scale 2 k) := by
  have a := const p (by decide : 16 ≤ 2^4)
  have b := const p (by decide : 2 ≤ 2^1)
  have c := ((coefficient p).pow 4).double (b.raise (by decide)) p
  exact (a.product (linear k)).product c

theorem multiplicity (p : 0 < k) : Fits k 15 (repeatCount k) := by
  have a := const p (by decide : 10 ≤ 2^4)
  have b := (dep p).double (const p (by decide : 2 ≤ 2^4)) p
  exact (a.product (linear k)).product (b.pow 2)

theorem overall (p : 0 < k) :
    Fits k 100 ((1+density k+1+repeatCount k)*Sample.scale 2 k) := by
  have a := const p (by decide : 1 ≤ 2^4)
  have b := (a.double (dep p) p).double (a.raise (by decide)) p
  have c := (b.raise (by decide : 4+1+1 ≤ 15)).double (multiplicity p) p
  exact (c.product (length_scale p)).raise (by decide)

theorem total_upper (p : 0 < k) (v : 0 < t) : total k t ≤ 2^(100*k)*t := by
  refine le_trans ?_ (Nat.mul_le_mul_right t (overall p))
  have z : 1 ≤ baseSize k t := Sample.size_pos (by decide) p v
  rw [total,clones,show rows k t = density k * baseSize k t from rfl,mul_assoc _ (Sample.scale 2 k) t]
  change _ ≤ (1+density k+1+repeatCount k) * baseSize k t
  rw [add_mul,add_mul,add_mul,one_mul]
  omega

end
end EpsNets3D.Transversals.Hard.Rate
