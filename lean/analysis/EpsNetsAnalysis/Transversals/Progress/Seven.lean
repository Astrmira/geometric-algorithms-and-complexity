module

public import EpsNetsAnalysis.ThreePointWitness
public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
noncomputable section
open Finset
open scoped Classical

abbrev Point := ℝ × ℝ × ℝ

def sq (p : Point) := p.1^2 + p.2.1^2 + p.2.2^2

-- 抛物面上四维仿射函数的拉回。
def Lift (f : Point → ℝ) :=
  ∃ a b c d e : ℝ, ∀ p, f p = a*p.1 + b*p.2.1 + c*p.2.2 + d*sq p + e

def free (P Q : Finset Point) : Prop :=
  ∀ T ⊆ Q, T.card = 3 → ∀ f, Lift f →
    (∀ p ∈ T, 0 < f p) → (∀ p ∈ P, p ∉ T → f p < 0) → False

def score (B : ContinuousBall3 ℝ) (p : Point) :=
  B.rSq - sq (p - (B.cx,B.cy,B.cz))

theorem sign (B : ContinuousBall3 ℝ) (p : Point) :
    B.contains p ↔ 0 < score B p := by
  simp [ContinuousBall3.contains, score, sq, sub_pos, pow_two]

theorem linear (B : ContinuousBall3 ℝ) : Lift (score B) := by
  refine ⟨2*B.cx,2*B.cy,2*B.cz,-1,B.rSq-B.cx^2-B.cy^2-B.cz^2,fun p => ?_⟩
  simp [score, sq]
  ring

theorem tangent {x y : Point} (ne : y ≠ x) : 0 < sq (y-x) := by
  by_contra! h
  have h1 : (y-x).1 = 0 := by
    have e : (y-x).1^2 = 0 := by
      unfold sq at h
      nlinarith [sq_nonneg (y-x).2.1, sq_nonneg (y-x).2.2]
    exact sq_eq_zero_iff.mp e
  have h2 : (y-x).2.1 = 0 := by
    have e : (y-x).2.1^2 = 0 := by
      unfold sq at h
      nlinarith [sq_nonneg (y-x).1, sq_nonneg (y-x).2.2]
    exact sq_eq_zero_iff.mp e
  have h3 : (y-x).2.2 = 0 := by
    have e : (y-x).2.2^2 = 0 := by
      unfold sq at h
      nlinarith [sq_nonneg (y-x).1, sq_nonneg (y-x).2.1]
    exact sq_eq_zero_iff.mp e
  exact ne (sub_eq_zero.mp (Prod.ext h1 (Prod.ext h2 h3)))

variable {T A P Q : Finset Point} {f : Point → ℝ}

/-- 在任意有限样本上把开切的零分数向外移，保持所有正号。 -/
theorem strict (f : Point → ℝ) (l : Lift f) (nt : T.Nonempty)
    (hit : ∀ p ∈ T, 0 < f p) (avoid : ∀ p ∈ P, p ∉ T → f p ≤ 0) :
    ∃ g, Lift g ∧ (∀ p ∈ T, 0 < g p) ∧ (∀ p ∈ P, p ∉ T → g p < 0) := by
  obtain ⟨x,hx,hmin⟩ := T.exists_min_image f nt
  obtain ⟨a,b,c,d,e,h⟩ := l
  refine ⟨fun p => f p - f x/2,⟨a,b,c,d,e-f x/2,?_⟩,?_,?_⟩
  · intro p
    dsimp only
    rw [h p]
    ring
  · intro p hp
    linarith [hit x hx,hmin p hp]
  · intro p hp hn
    linarith [hit x hx, avoid p hp hn]

/-- 先扣掉最低正分，再按该点的切平面调整。并列最低时仍只去掉一个点。 -/
theorem trim (subset : T ⊆ P) (card : T.card = 4) (l : Lift f)
    (hit : ∀ p ∈ T, 0 < f p) (avoid : ∀ p ∈ P, p ∉ T → f p ≤ 0) :
    ∃ A ⊆ T, A.card = 3 ∧ ∃ g, Lift g ∧
      (∀ p ∈ A, 0 < g p) ∧ (∀ p ∈ P, p ∉ A → g p < 0) := by
  obtain ⟨x,hx,hmin⟩ := T.exists_min_image f (card_pos.mp (by omega))
  obtain ⟨z,_,hz⟩ := P.exists_max_image (fun y => sq (y-x)) ⟨x,subset hx⟩
  let k := (sq (z-x)+1)/f x
  have fx := hit x hx
  have hpos : 0 ≤ sq (z-x) := by unfold sq; positivity
  have kp : 0 < k := by dsimp [k]; positivity
  have eq : k*f x = sq (z-x)+1 := div_mul_cancel₀ _ fx.ne'
  have size : (T.erase x).card = 3 := by rw [card_erase_of_mem hx,card]
  let g := fun y => k*(f y - f x) + sq (y-x)
  have lg : Lift g := by
    obtain ⟨a,b,c,d,e,h⟩ := l
    refine ⟨k*a-2*x.1,k*b-2*x.2.1,k*c-2*x.2.2,k*d+1,k*(e-f x)+sq x,?_⟩
    intro p
    dsimp [g]
    rw [h p]
    simp [sq]
    ring
  refine ⟨T.erase x,erase_subset _ _,size,
    strict g lg (card_pos.mp (by omega)) ?_ ?_⟩
  · intro p hp
    obtain ⟨ne,m⟩ := mem_erase.mp hp
    exact add_pos_of_nonneg_of_pos (mul_nonneg kp.le (sub_nonneg.mpr (hmin p m))) (tangent ne)
  · intro p hp hn
    by_cases pe : p = x
    · subst p
      simp [g,sq]
    · have f0 := avoid p hp (fun m => hn (mem_erase.mpr ⟨pe,m⟩))
      have h0 := mul_nonpos_of_nonneg_of_nonpos kp.le f0
      change k*(f p - f x) + sq (p-x) ≤ 0
      linarith [hz p hp]

-- 假设只涉及恰好十一点的四维严格三点切。结论是任意样本上的实开球强网。
def ElevenObstruction : Prop :=
  ∀ A : Finset Point, A.card = 11 → ∃ Q ⊆ A, Q.card = 4 ∧ free A Q

theorem upper (obstruction : ElevenObstruction) (P : Finset Point) (h : 11 ≤ P.card) :
    ∃ S ⊆ P, S.card = P.card - 4 ∧ ∀ B : ContinuousBall3 ℝ,
       3 ≤ (P.filter B.contains).card → ∃ x ∈ S, B.contains x := by
  obtain ⟨A,ap,ac⟩ := exists_subset_card_eq h
  obtain ⟨Q,qa,qc,fr⟩ := obstruction A ac
  have qp := qa.trans ap
  refine ⟨P \ Q,sdiff_subset,by rw [card_sdiff_of_subset qp,qc],?_⟩
  intro B hb
  by_contra! none
  let T := P.filter B.contains
  have t : T ⊆ Q := by
    intro p hp
    obtain ⟨m,u⟩ := mem_filter.mp hp
    by_contra n
    exact none p (mem_sdiff.mpr ⟨m,n⟩) u
  have hit (p) (hp : p ∈ T) := (sign B p).mp (mem_filter.mp hp).2
  have miss (p) (hp : p ∈ A) (hn : p ∉ T) : score B p ≤ 0 :=
    le_of_not_gt fun b => hn (mem_filter.mpr ⟨ap hp,(sign B p).mpr b⟩)
  have h3 : 3 ≤ T.card := hb
  have h4 := card_le_card t
  by_cases ct : T.card = 3
  · obtain ⟨g,l,b,d⟩ := strict _ (linear B) (card_pos.mp (by omega)) hit miss
    exact fr T t ct g l b d
  · obtain ⟨U,u,uc,g,l,b,d⟩ := trim (t.trans qa) (by omega) (linear B) hit miss
    exact fr U (u.trans t) uc g l b d

/-- 用已有整数见证给出 11 至 15 点的匹配下界。普遍方向仍以十一点命题为前提。 -/
theorem exact_window (h : ElevenObstruction) (n : ℕ) (lo : 11 ≤ n) (hi : n ≤ 15) :
    (∀ P : Finset Point, P.card = n →
      ∃ S ⊆ P, S.card = n-4 ∧ ∀ B : ContinuousBall3 ℝ,
       3 ≤ (P.filter B.contains).card → ∃ x ∈ S, B.contains x) ∧
    (∃ Q : Finset Point, Q.card = n ∧
      ∀ S ⊆ Q, S.card < n - 4 → ∃ B : ContinuousBall3 ℝ,
        (Q.filter B.contains).card = 3 ∧ Disjoint S (Q.filter B.contains)) := by
  refine ⟨?_, ThreePointWitness.three_point_lower_bound n (by omega) hi⟩
  intro P card
  subst n
  exact upper h P lo

end
end EpsNets3D.Transversals.Eleven
