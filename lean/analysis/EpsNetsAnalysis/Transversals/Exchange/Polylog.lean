module

public import EpsNetsAnalysis.Transversals.Exchange.Clip
public import EpsNetsAnalysis.Transversals.Exchange.Parameters
public import EpsNetsAnalysis.Transversals.Profile.Family

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


open Wire Profile
variable {α ρ : Type} {R : ρ → α → Prop} {B : ℝ}

def UniformRange (R : ρ → α → Prop) (B : ℝ) :=
  ∃ c : ℝ,0 < c ∧ ∀ᶠ N : ℕ in atTop,
    ∃ X : Finset α,X.card=N ∧ ∀ r : ℝ,0 < r → r ≤ (log N)^B →
      c*N*min 1 (log N/r) ≤ (smallestStrongNet R (r/N) X:ℝ)

theorem polylog (h : 2 ≤ B) (f : Implements R 1) : UniformRange R B := by
  have b : 0 < factor B := zero_lt_one.trans_le (factor_lb h)
  refine ⟨1/(8796093022208*factor B),by positivity,?_⟩
  filter_upwards [parameters h] with N s
  obtain ⟨p,v,t,H,d,g,u,a,l,y,i,j,w,z,e⟩ := s
  obtain ⟨X,m,q⟩ := sample f g u l w z
  refine ⟨X,m,fun r r0 r1 => ?_⟩
  have r2 : 16384*r/d < H := by
    rw [div_lt_iff₀ (by positivity)]
    have d1 : 1 ≤ (d:ℝ) := by exact_mod_cast l
    linarith only [mul_le_mul_of_nonneg_left r1 (by norm_num : (0:ℝ) ≤ 16384),
      le_mul_of_one_le_right (Nat.cast_nonneg (α:=ℝ) H) d1,i]
  obtain ⟨k,hk,low,high⟩ := select_key g a y r2
  obtain ⟨U,hU,eq⟩ := Grid.least R (show 0 < r/N by positivity)
    (card_pos.mp (show 0 < X.card from p.trans_eq m.symm))
  have lim : r/N*N ≤ (k:ℝ)*d/16384 := by
    rw [div_mul_cancel₀ _ (by positivity)]
    linarith only [(div_le_iff₀ (by positivity : (0:ℝ)<d)).mp low]
  rw [←eq]
  exact clip_result g.pos b (clipped g.pos b j l e v.le r0 high) v.le r0 (q k hk _ lim U hU)

/-- 第十章的同一样本结论，对两个严格开范围族均保留全部实数门槛。 -/
theorem polylog_balls_ellipses (h : 2 ≤ B) :
    UniformRange (openUnit (d:=3)) B ∧ UniformRange quadrant B :=
  ⟨polylog h (Sphere.open_tables (b:=1) (by decide) (by decide)),
    polylog h quadrant_tables⟩

end
end EpsNets3D.Transversals.Exchange
