module

public import EpsNetsAnalysis.Transversals.Scroll.Guards
public import EpsNetsAnalysis.Transversals.Scroll.Sphere
public import EpsNetsAnalysis.Transversals.Relay.Finite

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} [Fintype I] [Fintype J]

def plane (f : Test) (σ : ℝ) (p : Lift) :=
  -f.n*p.H + f.m*p.B + σ*((f.a-f.c)*p.C+f.b*p.D+(f.a+f.c)*p.w)

def change (f : Test) (x : ℝ × ℝ) := f.c*(1+x.1^2)*x.2^2

def imagePoint (x : ℝ × ℝ) (σ : ℝ) := model x.1 (σ*x.2)

theorem transfer (f : Test) (x : ℝ × ℝ) (σ : ℝ) :
    plane f σ (imagePoint x σ) = 2*σ*(score f x + σ^2*change f x) := by
  unfold plane imagePoint model change score den
  dsimp only
  ring

theorem keep_sign {a b r : ℝ} (hr : 0 < r) (h : |b| < |a|) :
    r*(a+b) < 0 ↔ a < 0 := by
  rcases lt_or_ge a 0 with hu|hu
  · rw [abs_of_neg hu] at h
    have hv : a+b < 0 := by linarith [(abs_lt.mp h).2]
    exact iff_of_true (mul_neg_of_pos_of_neg hr hv) hu
  rw [abs_of_nonneg hu] at h
  have hv : 0 < a+b := by linarith [(abs_lt.mp h).1]
  exact iff_of_false (not_lt_of_ge (mul_pos hr hv).le) (not_lt_of_ge hu)

-- 共同的小参数保留整张表，同时保证第一条方程精确为零且每个查询在同一极点为正。
theorem finite_table (x : I → ℝ × ℝ) (f : J → Test)
    (he : ∀ i j, score (f j) (x i) ≠ 0) :
    ∃ d : ℝ, 0 < d ∧ ∀ σ : ℝ, 0 < σ → σ < d →
    (∀ j, 0 < plane (f j) σ pole) ∧
    (∀ i, sphere (imagePoint (x i) σ) ∧ F (imagePoint (x i) σ) = 0 ∧
      G (imagePoint (x i) σ) = 4*σ^3*(x i).2^3*(1+(x i).1^2)) ∧
    (∀ i j, plane (f j) σ (imagePoint (x i) σ) < 0 ↔ score (f j) (x i) < 0) := by
  obtain ⟨d,hd,hd'⟩ := Relay.choose_scale (I := I × J)
    (fun p => score (f p.2) (x p.1)) (fun p => change (f p.2) (x p.1))
    (fun p => he p.1 p.2)
  obtain ⟨e,he,he'⟩ := Relay.choose_scale (fun j => (f j).n)
    (fun j => (f j).a+(f j).c) (fun j => (f j).slope_pos.ne')
  refine ⟨min 1 (min d e),by positivity,?_⟩
  intro σ hσ hs
  obtain ⟨hu,hv⟩ := lt_min_iff.mp hs
  obtain ⟨hsd,hse⟩ := lt_min_iff.mp hv
  refine ⟨?_,?_,?_⟩
  · intro j
    have hq := he' σ hσ hse j
    rw [abs_of_pos (f j).slope_pos] at hq
    unfold plane pole
    dsimp only
    linarith only [(abs_lt.mp hq).1]
  · intro i
    obtain ⟨hp,hf,hg⟩ := exact_model (x i).1 (σ*(x i).2)
    refine ⟨hp,hf,?_⟩
    unfold imagePoint
    rw [hg]
    ring
  intro i j
  rw [transfer]
  exact keep_sign (by positivity) (hd' (σ^2) (by positivity) (by nlinarith) (i,j))

theorem cubic (t z η p a : ℝ) :
    (-t^2-η*p)+(1-η*a*t)*(t^2+η*z) = η*(z-p-a*t^3)-η^2*a*t*z := by ring

end
end EpsNets3D.Transversals.Scroll
