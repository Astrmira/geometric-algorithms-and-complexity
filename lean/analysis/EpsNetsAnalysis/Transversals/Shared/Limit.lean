module

public import EpsNetsAnalysis.Transversals.Shared.Upper
public import EpsNetsAnalysis.Transversals.Profile.Limit

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {V : Type} [LinearOrder V] [Fintype V] {d : ℕ} {u : Bool} {P : V → Space d}


open Filter Topology

def leading (d : ℕ) (t : ℝ) := (d:ℝ)/2 * log t
def base (d n : ℕ) (w : ℝ) := min (leading d (min (kappa d) w)) (log n)
def totalBase (d n : ℕ) := min (leading d (kappa d)) (log n)

theorem axes (d : ℕ) : (d:ℝ) ≤ kappa d := by
  let f := EuclideanSpace.basisFun (Fin d) ℝ
  have g := f.orthonormal
  have h : Spherical (univ.image f) := by
    constructor
    · intro u m
      obtain ⟨i,_,rfl⟩ := mem_image.mp m
      exact g.1 i
    intro u m v l e
    obtain ⟨i,_,rfl⟩ := mem_image.mp m
    obtain ⟨j,_,rfl⟩ := mem_image.mp l
    have p := norm_sub_sq_real (f i) (f j)
    rw [g.1,g.1,g.2 (fun c => e (congrArg _ c))] at p
    rw [dist_eq_norm]
    nlinarith [norm_nonneg (f i - f j)]
  have a := h.le
  rw [card_image_of_injective _ g.linearIndependent.injective,card_univ,Fintype.card_fin] at a
  exact Nat.cast_le.mpr a

variable {t δ : ℝ}

theorem factor_leading (D : 4 ≤ d) (T : 8 ≤ t) :
    factor d (4*t) ≤ (1+Profile.slack t)*leading d t := by
  have q := Profile.pos T
  have u := Profile.log_gap T
  have b := Profile.log_gap (by linarith : 8 ≤ 4*t)
  have a : (4:ℝ) ≤ d := by exact_mod_cast D
  have e : (1+Profile.slack t)*leading d t =
      d/2*log t + 500*d*(1+log (log t)) := by
    unfold Profile.slack leading
    field_simp
    ring
  have l : log (4*t) ≤ 2+log t := by
    rw [log_mul (by norm_num) (by linarith : t ≠ 0),log_four_eq]
    linarith [log_two_lt_d9]
  rw [factor,e]
  have p := Nat.cast_nonneg (α:=ℝ) d
  linarith only [mul_le_mul_of_nonneg_left u p,mul_le_mul_of_nonneg_left b p,
    mul_le_mul_of_nonneg_left l p,mul_nonneg p (Profile.nonneg T),a]

theorem size_leading {n : ℕ} (a : 8 ≤ (n:ℝ)) :
    capSize n ≤ (1+Profile.slack n)*log n := by
  have q := Profile.pos a
  rw [capSize,log_mul (by norm_num) (by linarith : (n:ℝ) ≠ 0),add_mul,Profile.slack,div_mul_cancel₀ _ q.ne']
  linarith [log_two_lt_d9,Profile.nonneg a]

theorem scaled (D : 4 ≤ d) (a : 8 ≤ t) (n : ℕ) (b : 8 ≤ (n:ℝ))
    (l : Profile.slack t ≤ δ) (r : Profile.slack n ≤ δ) (h : 0 ≤ δ) :
    min (factor d (4*t)) (capSize n) ≤ (1+δ)*min (leading d t) (log n) := by
  rw [mul_min_of_nonneg _ _ (by linarith : 0 ≤ 1+δ)]
  exact min_le_min ((factor_leading D a).trans
    (mul_le_mul_of_nonneg_right (by linarith) (mul_nonneg (by positivity) (Profile.pos a).le)))
    ((size_leading b).trans (mul_le_mul_of_nonneg_right (by linarith) (Profile.pos b).le))

/-- 三种模型可共用一个门槛，参数增长速度可以互不相关。 -/
theorem uniform_upper (e : 0 < δ) : ∃ T : ℝ, 8 ≤ T ∧
    ∀ {V : Type} [LinearOrder V] [Fintype V] [Nontrivial V] {d : ℕ} (P : V → Space d),
      Function.Injective P → T ≤ d → T ≤ Fintype.card V →
      (∀ (v : V) (w : ℝ), T ≤ w → lp (fromSite P v) ≤ w →
        gap (fromSite P v) ≤ (1+δ)*base d (Fintype.card V) w) ∧
      (∀ u,gap (graph P u) ≤ (1+δ)*totalBase d (Fintype.card V)) := by
  obtain ⟨T,h⟩ := eventually_atTop.mp ((eventually_ge_atTop (8:ℝ)).and
    (Profile.slack_zero.eventually (gt_mem_nhds e)))
  refine ⟨T,(h T le_rfl).1,?_⟩
  intro V i j k d x p a b
  have D : 4 ≤ d := by exact_mod_cast (show 4 ≤ (d:ℝ) by linarith [(h d a).1])
  have l := a.trans (axes d)
  obtain ⟨m,r⟩ := h _ b
  constructor
  · intro v w z y
    obtain ⟨t,g⟩ := h _ (le_min l z)
    refine (source_bound D p v y).trans (le_trans
      (min_le_min ?_ le_rfl) (scaled D t _ m g.le r.le e.le))
    exact factor_mono _ (by linarith) (by linarith)
  intro u
  obtain ⟨t,g⟩ := h _ l
  exact (graph_bound D p u).trans (scaled D t _ m g.le r.le e.le)

end
end EpsNets3D.Transversals.Shared
