module

public import EpsNetsAnalysis.Transversals.Remaining.BandWeights
public import EpsNetsAnalysis.Transversals.Remaining.BandGap

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def Block (K i d e m a y z h : ℝ) :=
  ∀ L : Form,
    value h L (site K i (z*a)) < 0 → value h L (site K (i+d) y) < 0 →
    0 ≤ value h L (site K i 0) → 0 ≤ value h L (site K i (z*m)) →
    0 ≤ value h L (site K (i+e) 0) → False

theorem Good.block {K i d e m a y z : ℝ} (b : Good K i d e m a y z)
    (he : e ≠ 0) (hk : 0 < K) (ha : 0 < a) (hm : a < m) :
    ∀ᶠ h in 𝓝[>] (0:ℝ), Block K i d e m a y z h := by
  have p : ∀ᶠ h in 𝓝[>] (0:ℝ), 0 < compareSites K i d e m a y z (q h) := by
    apply stays_pos
    · unfold compareSites mix q;fun_prop
    · rw [compare_zero _ _ _ _ _ _ _ _ he]
      exact mul_pos (mul_pos (mul_pos (mul_pos (ha.trans hm) (sq_pos_of_pos b.pos)) ha)
        (sub_pos.mpr hm)) b.r
  filter_upwards [p] with h r
  intro L x y1 o u v
  rw [← compare_value _ _ _ _ _ _ _ _ _ he L] at r
  exact r.not_gt (sign_mix hk ha hm b.pos b.g b.v b.u b.o x y1 u v o)

def Near (P : ℝ → ℝ → Prop) :=
  ∀ᶠ d in 𝓝[>] (0:ℝ), ∀ᶠ h in 𝓝[>] (0:ℝ), P d h

theorem Near.map {P Q : ℝ → ℝ → Prop} (p : Near P) (f : ∀ d h, P d h → Q d h) :
    Near Q := by
  unfold Near at *
  exact p.mono fun d hd => hd.mono (f d)

theorem Near.and {P Q : ℝ → ℝ → Prop} (p : Near P) (q : Near Q) :
    Near (fun d h => P d h ∧ Q d h) := by
  unfold Near at *
  exact (p.and q).mono fun _ hd => hd.1.and hd.2

theorem near_all {ι : Sort*} [Finite ι] {P : ℝ → ℝ → ι → Prop}
    (p : ∀ i, Near (fun d h => P d h i)) : Near (fun d h => ∀ i, P d h i) := by
  unfold Near at *
  simp only [eventually_all]
  exact p

theorem near_imp {A : Prop} {P : ℝ → ℝ → Prop} (p : A → Near P) : Near (fun d h => A → P d h) :=
  near_all p

theorem Near.pick {P : ℝ → ℝ → Prop} (p : Near P) :
    ∃ L H : ℕ, 0 < L ∧ 0 < H ∧ P (L:ℝ)⁻¹ (H:ℝ)⁻¹ := by
  obtain ⟨L,l,t⟩ := small_inv p
  obtain ⟨H,h,w⟩ := small_inv t
  exact ⟨L,H,l,h,w⟩

end
end EpsNets3D.Transversals.Bands
