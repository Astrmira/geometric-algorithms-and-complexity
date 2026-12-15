module

public import EpsNetsAnalysis.Transversals.Packet.Many
public import EpsNetsAnalysis.Transversals.Packet.Build
public import EpsNetsAnalysis.Transversals.Packet.Letters

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


open Filter

/-- 常数只取决于允许的误差，不随块数和环境维数变化。 -/
structure Rates (ξ : ℝ) where
  radix : ℕ
  h : ℝ
  β : ℝ
  b : ℝ
  μ : ℝ
  width : 2 ≤ radix
  scale : 1 ≤ h
  mass : 0 < β
  cap : β ≤ 1
  rate : (1-ξ)*log radix ≤ h*β
  slow : h*β ≤ log radix
  wide : 1 ≤ b
  pos : 0 < μ
  small : μ ≤ 1

structure Model (r : Rates ξ) (k : ℕ) (X L : Type) [Fintype X] [Fintype L] where
  G : Sheet X L
  f : X → ℝ
  g : X → ℝ
  E : L → Lens
  inputs : Fintype.card X=r.radix^k
  labels : Fintype.card L=Fintype.card X*k
  horizontal : ∀ x, |f x| ≤ r.b^k
  vertical : ∀ x, |g x| ≤ r.b^k
  short : ∀ i,(E i).short (r.b^k)
  strict : ∀ x y i,r.μ ≤ signed (i ∈ G.hit x y) ((E i).eval (f x) (g y))
  strong : robust G (r.h*(2-3*ξ)) (r.h/r.β)

def supply (r : Rates ξ) :=
  ∀ᶠ k : ℕ in atTop, ∃ (X L : Type) (_ : Fintype X) (_ : DecidableEq X)
    (_ : Nonempty X) (_ : Fintype L) (_ : DecidableEq L), Nonempty (Model r k X L)

/-- 第十六章的短系数表。横向只用共享输入，纵向独立选输出。 -/
theorem short_tables (h : 0 < ξ) (p : ξ < 1) : ∃ r : Rates ξ,supply r := by
  obtain ⟨A,Ω,f,e,n,o,⟨D⟩⟩ := word_exists h p
  obtain ⟨C⟩ := letters (alphabet D)
  let r : Rates ξ := ⟨Fintype.card A,D.h,D.β,C.base,C.μ,D.base,D.scale,
    D.pos,D.cap,D.rate,D.slow,C.rise,C.positive,C.small⟩
  refine ⟨r,?_⟩
  unfold supply
  filter_upwards [many D,eventually_gt_atTop 0] with k a u
  obtain ⟨X,L,F,d,b,t,v,G,P,l,y,i,j,z⟩ := a
  obtain ⟨B⟩ := C.build i
  obtain ⟨E,s,_,w⟩ := B.realizes G j
  refine ⟨X,L,F,d,b,t,v,⟨⟨G,B.f,B.g,E,l,y,B.left,?_,s,?_,z⟩⟩⟩
  · exact fun x => (B.right x).trans (C.below.trans (le_self_pow₀ C.rise u.ne'))
  intro x y i
  exact w x y i _ _ (by simp [C.positive.le])
    (by rw [sub_self,abs_zero];exact div_nonneg C.positive.le (pow_nonneg C.qp.le _))

theorem Model.hit_iff {r : Rates ξ} [Fintype X] [Fintype L] (B : Model r k X L)
    (x y : X) (i : L) : i ∈ B.G.hit x y ↔ 0 < (B.E i).eval (B.f x) (B.g y) := by
  have p := B.strict x y i
  unfold signed at p
  split at p
  next m => exact iff_of_true m (r.pos.trans_le p)
  next m => exact iff_of_false m (by linarith only [r.pos,p])

end
end EpsNets3D.Transversals.Packet
