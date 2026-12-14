module

public import EpsNetsAnalysis.Transversals.Window16.Assemble

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}


theorem uniform_lower (e : 0 < δ) :
    ∃ T : ℝ, 8 ≤ T ∧ ∀ {d N : ℕ} {w : ℝ},T ≤ d → T ≤ N → T ≤ w →
      Example d N w ((1-δ)*base d N w) ((N:ℝ)^285) := by
  let ξ := min (δ/12) (1/100)
  have x : 0 < ξ := lt_min (by positivity) (by norm_num)
  have y : ξ ≤ 1/100 := min_le_right ..
  obtain ⟨r,g⟩ := setup x y
  obtain ⟨R,m⟩ := short_tables x (by linarith)
  obtain ⟨k₀,t⟩ := eventually_atTop.mp m
  obtain ⟨A,p⟩ := eventually_atTop.mp ((eventually_ge_atTop (1:ℝ)).and (words R g k₀))
  obtain ⟨D₀,z⟩ := eventually_atTop.mp (g.ready.and
    ((tendsto_natCast_atTop_atTop (R:=ℝ)).eventually (eventually_ge_atTop (4*log R.b))))
  obtain ⟨T,c,h⟩ := threshold D₀ (zero_lt_one.trans_le (p A le_rfl).1)
  refine ⟨max T (1/R.μ),c.trans (le_max_left ..),?_⟩
  intro d N w u b f
  have o : 6 ≤ N := by
    have n := c.trans ((le_max_left ..).trans b)
    exact_mod_cast (show 6 ≤ (N:ℝ) by linarith)
  have i : 0 < w := lt_of_lt_of_le (by norm_num : (0:ℝ)<8)
    (c.trans ((le_max_left ..).trans f))
  obtain ⟨D,a,l,v,q,j,r₀⟩ := h ((le_max_left ..).trans u)
    ((le_max_left ..).trans b) ((le_max_left ..).trans f)
  obtain ⟨k,ι,mk⟩ := (p a q).2
  obtain ⟨X,L,x₁,x₂,x₃,x₄,x₅,⟨M⟩⟩ := t k ι
  have run : Run R r D N k a w := ⟨(z D l).1,j,mk,(z D l).2,(le_max_right ..).trans b,o,i⟩
  refine (run.successful M v).mono le_rfl ?_ le_rfl
  have s : ξ ≤ δ/12 := min_le_left ..
  rw [r₀]
  exact mul_le_mul_of_nonneg_right (by linarith) (mul_nonneg (by positivity) run.apos.le)

theorem uniform_both (e : 0 < δ) :
    ∃ T : ℝ, 8 ≤ T ∧ ∀ {d N : ℕ}, T ≤ d → T ≤ N →
      (∀ {V : Type} [LinearOrder V] [Fintype V] [Nontrivial V] (P : V → Space d),
        Function.Injective P → Fintype.card V = N →
        (∀ v (w : ℝ), T ≤ w → lp (fromSite P v) ≤ w →
          gap (fromSite P v) ≤ (1+δ)*base d N w) ∧
        (∀ o, gap (graph P o) ≤ (1+δ)*totalBase d N)) ∧
      (∀ w : ℝ,T ≤ w → Example d N w ((1-δ)*base d N w) ((N:ℝ)^285)) ∧
      Example d N (kappa d) ((1-δ)*totalBase d N) ((N:ℝ)^285) := by
  obtain ⟨A,p,l⟩ := uniform_lower e
  obtain ⟨B,q,h⟩ := Shared.uniform_upper e
  refine ⟨max A B,p.trans (le_max_left ..),?_⟩
  intro d N u v
  have b := l ((le_max_left ..).trans u) ((le_max_left ..).trans v) (w:=kappa d)
    (((le_max_left ..).trans u).trans (axes d))
  rw [base,min_self] at b
  refine ⟨?_,fun w t => l ((le_max_left ..).trans u)
    ((le_max_left ..).trans v) ((le_max_left ..).trans t),b⟩
  intro V i j k P c f
  subst N
  obtain ⟨m,n⟩ := h P c ((le_max_right ..).trans u) ((le_max_right ..).trans v)
  exact ⟨fun z w a => m z w ((le_max_right ..).trans a),n⟩

end
end EpsNets3D.Transversals.Window16
