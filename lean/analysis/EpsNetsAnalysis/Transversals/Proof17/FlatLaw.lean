module

public import EpsNetsAnalysis.Transversals.Proof17.Extreme

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

theorem height_convex [IsProbabilityMeasure μ] {w : Cloud I} {b : Frame w} (g : Regular w)
    (h : Samples w b p μ) (e : ∀ n, points (w n) univ = univ) (m : ℕ) (m0 : 3 ≤ m) :
    vertices μ m = m := by
  by_cases z : m = 3
  · simp [z,low_hull μ 3 (by decide)]
  let F (n : ℕ) (x : Fin m → Copies I n) := ((points (w n) (support x)).card:ℝ)
  let G (n : ℕ) (_ : Fin m → Copies I n) := (m:ℝ)
  have a (n) (x : Fin m → Copies I n) (i : Function.Injective x) : F n x = G n x := by
    have q : points (w n) (support x) = support x := by
      refine Subset.antisymm (points_sub ..) fun j h => points_mono (subset_univ _) j ?_ h
      rw [e]
      exact mem_univ _
    unfold F G
    rw [q,support]
    let _ : DecidableEq (Copies I n) := fun _ _ => Classical.propDecidable _
    exact congrArg Nat.cast ((card_image_of_injective univ i).trans (card_univ.trans (Fintype.card_fin _)))
  have r (n) (x : Fin m → Copies I n) : |F n x - G n x| ≤ m := by
    have u : F n x ≤ m := by
      have v : (points (w n) (support x)).card ≤ m := by simpa using points_max (w n) x
      unfold F;exact_mod_cast v
    have t : 0 ≤ F n x := Nat.cast_nonneg _
    unfold G
    rw [abs_le]
    constructor <;> linarith
  have l : Tendsto (fun n => (iid (divided p n) (Fin m)).avg (G n)) rising (𝓝 (m:ℝ)) := by
    simp only [G,Law.avg_const];exact tendsto_const_nhds
  refine tendsto_nhds_unique (h.height_all g Fan.euler m (by omega))
    ((transfer p (by positivity) a r l).congr' (Eventually.of_forall fun n => ?_))
  exact sample_product (divided p n) m (fun S => ((points (w n) S).card:ℝ))

def Uniform (μ : Measure ℝ) : Prop := ∀ f : ℝ → ℝ, Continuous f → twins μ f = bench f

open IntervalCheck

theorem convex_power [IsProbabilityMeasure μ] (h : Supported μ)
    (d : ∀ t, 3 ≤ t → vertices μ t = t) (n : ℕ) :
    twins μ (fun x => (1-x)^n) = bench (fun x => (1-x)^n) := by
  have g := d (n+3) (by omega)
  have e : basis n 0 = fun x => (1-x)^n := by ext x;simp [basis]
  have c : Continuous (basis n 0) := by rw [e];fun_prop
  have a : hull (n+3) = fun x =>
      2+(((n+3).choose 3:ℝ)/2) * (basis n 0 x + basis n 0 (1-x)) := by
    ext x
    simp only [hull,facet,Nat.add_sub_cancel]
    ring
  rw [vertices,a,h.add (f:=fun _ => 2)
    (g:=fun x => ((n+3).choose 3:ℝ)/2*(basis n 0 x + basis n 0 (1-x))) continuous_const
    (continuous_const.mul (twins_ct c)),avg_const,avg_scale] at g
  have y := bench_basis n 0 (by omega)
  rw [cap,show n+3-0-2=n+1 by omega] at y
  push_cast at g y
  rw [← e,twins]
  apply mul_left_cancel₀ (show ((n+3).choose 3:ℝ) ≠ 0 from
    (Nat.cast_pos.mpr (Nat.choose_pos (by omega))).ne')
  linarith

end
end EpsNets3D.Transversals.Records.Large
