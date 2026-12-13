module

public import EpsNetsAnalysis.TwoB.Quantitative

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {lo hi c ε : ℝ}

/-- 与旧开椭圆定义使用同样的半轴和中心。 -/
def radialSq (E : SemiAxisEllipse2 ℝ) (p : ℝ × ℝ) : ℝ :=
  ((p.1 - E.cx)/E.a)^2 + ((p.2 - E.cy)/E.b)^2

def closedInside (E : Bucket lo hi) (p : ℝ × ℝ) : Prop := radialSq E.val p ≤ 1

theorem radial_lt (E : SemiAxisEllipse2 ℝ) (p : ℝ × ℝ) :
    radialSq E p < 1 ↔ E.contains p := by simp only [radialSq,SemiAxisEllipse2.contains,sq]

theorem shrink (P : Finset (ℝ × ℝ)) (E : Bucket lo hi) :
    ∃ H : Bucket lo hi, ∀ p ∈ P, closedInside H p ↔ inside E p := by
  let S := (insert (0,0) P).filter E.val.contains
  have mem : (0,0) ∈ S := mem_filter.mpr ⟨mem_insert_self ..,E.property.2.2⟩
  obtain ⟨q,hq,top⟩ := exists_max_image S (radialSq E.val) ⟨_,mem⟩
  let m := radialSq E.val q
  have m0 : 0 ≤ m := by unfold m radialSq; positivity
  have m1 : m < 1 := (radial_lt _ _).mpr (mem_filter.mp hq).2
  let t := (1+m)/2
  have tp : 0 < t := by unfold t; linarith
  have b : t^2 < 1 := by
    have z : t < 1 := by unfold t; linarith
    nlinarith
  have a : m < t^2 := by
    unfold t
    nlinarith [sq_pos_of_pos (show 0 < 1-m by linarith)]
  let A : SemiAxisEllipse2 ℝ := ⟨E.val.cx,E.val.cy,t*E.val.a,t*E.val.b,
    mul_pos tp E.val.a_pos,mul_pos tp E.val.b_pos⟩
  have eq (p : ℝ × ℝ) : radialSq A p = radialSq E.val p / t^2 := by
    simp only [A,radialSq]
    have ha := E.val.a_pos
    have hb := E.val.b_pos
    field_simp
  have inc (p : ℝ × ℝ) (hp : p ∈ S) : radialSq A p < 1 := by
    rw [eq,div_lt_one (pow_pos tp _)]
    exact (top p hp).trans_lt a
  have hA : lo*A.b < A.a ∧ A.a < hi*A.b ∧ A.contains (0,0) := by
    refine ⟨?_,?_,(radial_lt _ _).mp (inc _ mem)⟩
    · simp only [A]
      linarith only [mul_lt_mul_of_pos_left E.property.1 tp]
    · simp only [A]
      linarith only [mul_lt_mul_of_pos_left E.property.2.1 tp]
  refine ⟨⟨A,hA⟩, fun p hp => ?_⟩
  change radialSq A p ≤ 1 ↔ E.val.contains p
  constructor
  · intro f
    rw [eq,div_le_one (pow_pos tp _)] at f
    exact (radial_lt _ _).mp (f.trans_lt b)
  · exact fun f => (inc p (mem_filter.mpr ⟨mem_insert_of_mem hp,f⟩)).le

/-- 允许通过逐迹选择代表来放大范围族。 -/
theorem lift_net {X A B : Type} {P N : Finset X} {f : A → X → Prop} {g : B → X → Prop}
    (cover : ∀ a, ∃ b, ∀ p ∈ P, g b p ↔ f a p)
    (h : StrongNet g ε P N) : StrongNet f ε P N := by
  refine ⟨h.1,fun a ha => ?_⟩
  obtain ⟨b,hb⟩ := cover a
  have e : P.filter (g b) = P.filter (f a) := filter_congr hb
  rw [← e] at ha
  obtain ⟨z,hz,gz⟩ := h.2 _ ha
  exact ⟨z,hz,(hb _ (h.1 hz)).mp gz⟩

theorem bucket_both (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε) (hu : ε < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      ∀ N, (StrongNet (inside (lo:=lo) (hi:=hi)) ε P N ∨
            StrongNet (closedInside (lo:=lo) (hi:=hi)) ε P N) →
        (invAck (1/ε) : ℝ) < 1600000 * ε * N.card := by
  obtain ⟨P,ne,lb⟩ := inverse_ackermann_lower hl hh hp hu
  exact ⟨P,ne,fun N h => lb N (h.elim id (lift_net (shrink P)))⟩

theorem bucket_at_least (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε) (hu : ε < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      ∀ N, StrongNetAtLeast (inside (lo:=lo) (hi:=hi)) ε P N →
        (invAck (1/ε) : ℝ) < 1600000 * ε * N.card := by
  obtain ⟨P,ne,lb⟩ := inverse_ackermann_lower hl hh hp hu
  exact ⟨P,ne,fun N h => lb N h.toStrict⟩

theorem fat_restrict {P N : Finset (ℝ × ℝ)} (hc : 1 < c)
    (h : StrongNet (fun (E : {E : SemiAxisEllipse2 ℝ // E.isFat c}) p =>
      E.val.contains p) ε P N) : StrongNet (inside (lo:=1) (hi:=c)) ε P N := by
  apply lift_net _ h
  intro E
  obtain ⟨u,v,_⟩ := E.property
  rw [one_mul] at u
  have b := lt_mul_of_one_lt_left E.val.a_pos hc
  exact ⟨⟨E.val,v.le,(u.trans b).le⟩,fun _ _ => Iff.rfl⟩

/-- 直接对接任意固定胖度 c>1 的原有定义，采用非严格重范围。 -/
theorem fat_lower (hc : 1 < c) (hp : 0 < ε) (hu : ε < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      ∀ N, StrongNetAtLeast (fun (E : {E : SemiAxisEllipse2 ℝ // E.isFat c}) p =>
        E.val.contains p) ε P N →
          (invAck (1/ε) : ℝ) < 1600000 * ε * N.card := by
  obtain ⟨P,ne,lb⟩ := inverse_ackermann_lower zero_lt_one hc hp hu
  exact ⟨P,ne,fun N h => lb N (fat_restrict hc h.toStrict)⟩

/-- 原问题的量词取反。允许上界常数依赖轴比桶，也允许它只管充分小的门槛。 -/
theorem full_two_b_false (hl : 0 < lo) (hh : lo < hi) :
    ¬ ∃ C ε₀ : ℝ, 0 < ε₀ ∧ ∀ ε : ℝ, 0 < ε → ε < ε₀ → ε < 1 →
      ∀ P : Finset (ℝ × ℝ), P.Nonempty →
        ∃ N, StrongNetAtLeast (fun (E : {E : SemiAxisEllipse2 ℝ //
          lo*E.b ≤ E.a ∧ E.a ≤ hi*E.b}) p => E.val.contains p) ε P N ∧
          (N.card : ℝ) ≤ C/ε := by
  rintro ⟨C,ε₀,hε,h⟩
  obtain ⟨a,P,ap,ab,au,ne,g⟩ := no_linear_strong_net hl hh C ε₀ hε
  obtain ⟨N,net,b⟩ := h a ap ab au P ne
  have q : StrongNet (inside (lo:=lo) (hi:=hi)) a P N := by
    apply lift_net _ net.toStrict
    intro E
    exact ⟨⟨E.val,E.property.1.le,E.property.2.1.le⟩,fun _ _ => Iff.rfl⟩
  exact (g N q).not_ge (by linarith [(le_div_iff₀ ap).mp b])


end
end EpsNets3D.TwoB
