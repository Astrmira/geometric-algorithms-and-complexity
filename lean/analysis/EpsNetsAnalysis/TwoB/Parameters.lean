module

public import EpsNetsAnalysis.TwoB.Transform

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


/-- 一步替换所需的内表。列次数只计算冻结行。 -/
structure Inner {J : Type} (r M : ℕ) (L : J → ℝ) (l κ ε G : ℝ) where
  sp : Spaced L l
  ok : Accuracy l κ ε G
  z : J
  top : L z = 1
  α : ℝ
  ap : 0 < α
  au : α ≤ 1/100
  rest : Nonempty {j // j ≠ z}
  GA : ℝ
  ga : G ≤ GA
  A : Layout {j // j ≠ z}
  counts : Counts A (r+1) M
  T : Chart A (fun j => L j.1 / α) (κ*α) (ε/100) GA

variable {J : Type} {r M : ℕ} {L : J → ℝ} {l κ ε G : ℝ}

structure Scales (I : Inner r M L l κ ε G) where
  F : I.A.Port → ℝ
  lO : ℝ
  law : Spaced F lO
  D : ℝ
  dp : 0 < D
  du : D ≤ 2
  fit : ∀ i, D * F i = I.T.t i * (1 + I.α * I.T.level i)
  P : Partition F M
  ω : ℝ
  wp : 0 < ω
  cut : ∀ b i j, b = P.block i → b ≠ P.block j →
      P.τ b * F j - (F j)^2 + ω ≤ P.τ b * F i - (F i)^2
  ξ : ℝ
  xp : 0 < ξ
  xu : ξ ≤ ε / 100
  margin : ∀ x i j, I.A.hit x i → ¬ I.A.hit x j →
    I.α * (I.T.v j).score (κ*I.α) (I.T.x x) + 3*ξ ≤
      I.α * (I.T.v i).score (κ*I.α) (I.T.x x)
  β : ℝ
  bp : 0 < β
  bu : β ≤ 1
  bt : ∀ i, β ≤ I.T.t i
  bx : ∀ j, β ≤ I.T.x j
  δ : ℝ
  dpos : 0 < δ
  dsmall : δ ≤ ξ/100
  dg : G * δ ≤ 1/100
  η : ℝ
  GO : ℝ
  o : Accuracy lO (κ*(δ*D)) η GO
  wk : κ*(δ*D) ≤ ω/500
  we : η ≤ ω/1000
  precise : ∀ i, D * η ≤ ξ * I.T.t i / 100
  reach : 4*G ≤ GO*(δ*β)

namespace Inner
variable (I : Inner r M L l κ ε G)

theorem small_level (i : I.A.Port) : |I.α * I.T.level i| ≤ ε/10 := by
  obtain ⟨v⟩ := I.rest
  let w := I.A.owner.symm (i,v)
  have he : I.A.home w = i := by simp [w,Layout.home]
  have h := (I.T.close w).raw_bound (I.T.ht _).1
  rw [I.T.common, he] at h
  rw [abs_mul,abs_of_pos I.ap]
  exact le_trans (mul_le_of_le_one_left (abs_nonneg _) (by linarith [I.au]))
    (by linarith [I.ok.ep])

end Inner

theorem choose_small {a b c : ℝ} (ha : 0 < a) (hb : 0 < b) (hc : 0 < c) :
    ∃ w : ℝ, 0 < w ∧ w ≤ a ∧ w ≤ b ∧ w ≤ c := by
  refine ⟨min a (min b c), by positivity, ?_⟩
  simpa only [le_min_iff] using le_refl (min a (min b c))

theorem choose_large {a b : ℝ} (ha : 0 < a) (hb : 0 < b) (Y : ℝ) :
    ∃ w : ℝ, 1000 ≤ w ∧ 100 ≤ a*w ∧ Y ≤ w*b := by
  refine ⟨max 1000 (max (100/a) (Y/b)), le_max_left _ _, ?_, ?_⟩
  · rw [mul_comm, ← div_le_iff₀ ha]
    exact le_trans (le_max_left _ _) (le_max_right _ _)
  · rw [← div_le_iff₀ hb]
    exact le_trans (le_max_right _ _) (le_max_right _ _)

namespace Inner
variable (I : Inner r M L l κ ε G)

theorem schedule :
    ∃ F : I.A.Port → ℝ, ∃ lO D : ℝ, Spaced F lO ∧ 0 < D ∧ D ≤ 2 ∧
      ∀ i, D * F i = I.T.t i * (1 + I.α * I.T.level i) := by
  let g (i : I.A.Port) := I.T.t i * (1 + I.α * I.T.level i)
  have gb (i : I.A.Port) : I.T.t i / 2 ≤ g i ∧ g i ≤ 2*I.T.t i := by
    have h := abs_le.mp (I.small_level i)
    have h₁ : 1/2 ≤ 1 + I.α * I.T.level i := by linarith [I.ok.e1]
    have h₂ : 1 + I.α * I.T.level i ≤ 2 := by linarith [I.ok.e1]
    have p := (I.T.ht i).1.le
    unfold g
    constructor
    · linarith only [mul_le_mul_of_nonneg_left h₁ p]
    · linarith only [mul_le_mul_of_nonneg_left h₂ p]
  have gp (i : I.A.Port) : 0 < g i := by linarith [(gb i).1,(I.T.ht i).1]
  have ne : (univ : Finset I.A.Port).Nonempty :=
    card_pos.mp (by rw [card_univ]; exact lt_of_lt_of_le (by decide) I.counts.two)
  obtain ⟨z,_,hz⟩ := exists_max_image univ g ne
  let F (i : I.A.Port) := g i / g z
  obtain ⟨lO,hlO,low⟩ := small_bound F (fun i => div_pos (gp i) (gp z))
  have hi i : F i ≤ 1 := (div_le_one (gp z)).mpr (hz i (mem_univ _))
  have top : F z = 1 := div_self (gp z).ne'
  have apart (i j : I.A.Port) (h : I.GA * I.T.t i ≤ I.T.t j) : 100 * F i ≤ F j := by
    unfold F
    rw [← mul_div_assoc]
    apply div_le_div_of_nonneg_right _ (gp z).le
    have k : 1000 ≤ I.GA := I.ok.big.trans I.ga
    linarith only [h,(gb i).2,(gb j).1,(I.T.ht i).1,
      mul_le_mul_of_nonneg_right k (I.T.ht i).1.le]
  refine ⟨F,lO,g z,⟨hlO,low,hi,⟨z,top⟩,?_⟩,gp z,
    by linarith [(gb z).2,(I.T.ht z).2],?_⟩
  · intro i j hij
    exact (I.T.pp i j hij).imp (apart i j) (apart j i)
  · intro i
    exact mul_div_cancel₀ (g i) (gp z).ne'

end Inner

theorem scales_exist (I : Inner r M L l κ ε G) (hM : 0 < M) : Nonempty (Scales I) := by
  obtain ⟨F,lO,D,law,dp,du,fit⟩ := I.schedule
  obtain ⟨P⟩ := cut_exists law hM
  obtain ⟨ω,wp,cut⟩ := P.gap
  obtain ⟨ρ,rp,margin⟩ := I.T.margin
  obtain ⟨β,bp,small⟩ := small_bound (Sum.elim I.T.t I.T.x) (by
    rintro (i|x)
    · exact (I.T.ht i).1
    · exact (I.T.hx x).1)
  have bt (i) : β ≤ I.T.t i := small (.inl i)
  have bx (x) : β ≤ I.T.x x := small (.inr x)
  obtain ⟨i,_⟩ := law.top
  have bu := (bt i).trans (I.T.ht i).2
  have ap := I.ap
  have ep := I.ok.ep
  have kp := I.ok.kp
  have gp := I.ok.gp
  have lp := law.pos
  obtain ⟨ξ,xp,xu,xr,_⟩ := choose_small
    (show 0 < ε/100 by positivity)
    (show 0 < I.α*ρ/3 by positivity) wp
  obtain ⟨δ,dpos,dsmall,dg,ds⟩ := choose_small
    (show 0 < ξ/100 by positivity)
    (show 0 < (1/100)/G by positivity)
    (show 0 < min (lO/1000) (ω/500) / (κ*D) by positivity)
  have kw : κ*(δ*D) ≤ min (lO/1000) (ω/500) := by
    linarith only [(le_div_iff₀ (mul_pos kp dp)).mp ds]
  obtain ⟨η,ηp,eu,we,ee⟩ := choose_small
    (show 0 < lO/1000 by positivity) (show 0 < ω/1000 by positivity)
    (show 0 < (ξ*β/100) / D by positivity)
  obtain ⟨GO,ob,ofr,reach⟩ := choose_large
    (show 0 < κ*(δ*D)*lO by positivity) (mul_pos dpos bp) (4*G)
  refine ⟨{
    F, lO, law, D, dp, du, fit, P, ω, wp, cut, ξ, xp, xu, margin := ?_,
    β, bp, bu, bt, bx, δ, dpos, dsmall, dg := ?_, η, GO,
    o := ⟨lp,law.le_one,by positivity,(le_min_iff.mp kw).1,ηp,eu,ob,ofr⟩,
    wk := (le_min_iff.mp kw).2, we, precise := ?_, reach }⟩
  · intro x j k hj hk
    linarith only [xr,mul_le_mul_of_nonneg_left (margin x j k hj hk) ap.le]
  · linarith only [(le_div_iff₀ gp).mp dg]
  · intro j
    linarith only [(le_div_iff₀ dp).mp ee,mul_le_mul_of_nonneg_left (bt j) xp.le]

end
end EpsNets3D.TwoB
