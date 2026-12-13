module

public import EpsNetsAnalysis.TwoB.RangeBoundary

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


open Upper

variable {l h ε : ℝ}

theorem unpack_open (P N : Finset (ℝ × ℝ)) :
    StrongNetAtLeast (bucketQuery l h) ε P N ↔
    N ⊆ P ∧ ∀ u v a b : ℝ, 0 < a → 0 < b → l ≤ a/b → a/b ≤ h →
      ε * P.card ≤ ((P.filter fun p => ((p.1-u)/a)^2 + ((p.2-v)/b)^2 < 1).card:ℝ) →
        ∃ p ∈ N, ((p.1-u)/a)^2 + ((p.2-v)/b)^2 < 1 := by
  constructor
  · rintro ⟨s,m⟩
    refine ⟨s,fun u v a b pa pb lo hi z => ?_⟩
    let E : Window l h := ⟨⟨u,v,a,b,pa,pb⟩,(le_div_iff₀ pb).mp lo,(div_le_iff₀ pb).mp hi⟩
    have e : bucketQuery l h E =
        (fun p : ℝ × ℝ => ((p.1-u)/a)^2 + ((p.2-v)/b)^2 < 1) :=
      funext (fun p => propext (radial_lt E.val p).symm)
    obtain ⟨p,hp,g⟩ := m E (by rwa [e])
    exact ⟨p,hp,(radial_lt _ _).mpr g⟩
  · rintro ⟨s,m⟩
    refine ⟨s,fun E z => ?_⟩
    have e : bucketQuery l h E = (fun p => radialSq E.val p < 1) :=
      funext (fun p => propext (radial_lt E.val p).symm)
    rw [e] at z
    obtain ⟨p,hp,g⟩ := m E.val.cx E.val.cy E.val.a E.val.b E.val.a_pos E.val.b_pos
      ((le_div_iff₀ E.val.b_pos).mpr E.property.1) ((div_le_iff₀ E.val.b_pos).mpr E.property.2) z
    exact ⟨p,hp,(radial_lt _ _).mp g⟩

/-- 题面只使用实数、有限集与椭圆方程。允许常数和起始门槛分别依赖两个端点。 -/
theorem question (l h : ℝ) (hl : 0 < l) (lh : l ≤ h) :
    (∃ C ε₀ : ℝ, 0 < ε₀ ∧ ∀ ε : ℝ, 0 < ε → ε < ε₀ → ε < 1 →
      ∀ P : Finset (ℝ × ℝ), P.Nonempty →
        ∃ N : Finset (ℝ × ℝ), N ⊆ P ∧ (N.card:ℝ) ≤ C/ε ∧
          ∀ u v a b : ℝ, 0 < a → 0 < b → l ≤ a/b → a/b ≤ h →
            ε * P.card ≤ ((P.filter fun p => ((p.1-u)/a)^2 + ((p.2-v)/b)^2 < 1).card:ℝ) →
              ∃ p ∈ N, ((p.1-u)/a)^2 + ((p.2-v)/b)^2 < 1) ↔ l = h := by
  rw [← interval_dichotomy hl lh]
  constructor
  · rintro ⟨C,t,z,m⟩
    refine ⟨C,t,z,fun ε ep eb eu P p => ?_⟩
    obtain ⟨N,s,b,g⟩ := m ε ep eb eu P p
    exact ⟨N,(unpack_open P N).mpr ⟨s,g⟩,b⟩
  · rintro ⟨C,t,z,m⟩
    refine ⟨C,t,z,fun ε ep eb eu P p => ?_⟩
    obtain ⟨N,g,b⟩ := m ε ep eb eu P p
    obtain ⟨s,u⟩ := (unpack_open (l := l) (h := h) (ε := ε) P N).mp g
    exact ⟨N,s,b,u⟩

/-- 每个预算内的候选网都会漏掉一枚严格重、含坐标原点且与全部输入点无触边的真实椭圆。 -/
theorem counterexample (l h : ℝ) (hl : 0 < l) (lh : l < h) (C ε₀ : ℝ) (ep : 0 < ε₀) :
    ∃ (ε : ℝ) (P : Finset (ℝ × ℝ)), 0 < ε ∧ ε < ε₀ ∧ ε < 1 ∧ P.Nonempty ∧
      ∀ N ⊆ P, (N.card:ℝ) ≤ C/ε →
        ∃ u v a b : ℝ, 0 < a ∧ 0 < b ∧ l < a/b ∧ a/b < h ∧
          ((0-u)/a)^2 + ((0-v)/b)^2 < 1 ∧
          ε * P.card < ((P.filter fun p => ((p.1-u)/a)^2 + ((p.2-v)/b)^2 < 1).card:ℝ) ∧
          (∀ p ∈ P, ((p.1-u)/a)^2 + ((p.2-v)/b)^2 ≠ 1) ∧
          ∀ p ∈ N, 1 < ((p.1-u)/a)^2 + ((p.2-v)/b)^2 := by
  obtain ⟨ε,P,hε,b,e,n,g⟩ := no_linear_strong_net hl lh C ε₀ ep
  refine ⟨ε,P,hε,b,e,n,fun N s a => ?_⟩
  have w : ∃ E : Bucket l h, ε * P.card < ((P.filter (inside E)).card:ℝ) ∧
      ∀ p ∈ N, ¬inside E p := by
    by_contra z
    have m : StrongNet (inside (lo := l) (hi := h)) ε P N := by
      refine ⟨s,fun E u => ?_⟩
      by_contra y
      exact z ⟨E,u,fun p t v => y ⟨p,t,v⟩⟩
    exact (g N m).not_ge (by rw [mul_comm]; exact (le_div_iff₀ hε).mp a)
  obtain ⟨E,heavy,miss⟩ := w
  let S := insert (0,0) P
  obtain ⟨t,pt,m⟩ := strict_dilation (Subtype.val : ↥S → Pt) E.val false
  let F := dilate E.val t pt
  have q (p : Pt) (z : p ∈ S) : strictMatch (inside E p) F p := by
    unfold inside
    rw [← radial_lt]
    exact m ⟨p,z⟩
  have eq : P.filter (inside E) = P.filter (fun p => radialSq F p < 1) := by
    refine filter_congr fun p z => ?_
    have d := q p (mem_insert_of_mem z)
    exact ⟨d.1,fun v => by_contra fun k => (d.2 k).not_ge v.le⟩
  rw [eq] at heavy
  refine ⟨F.cx,F.cy,F.a,F.b,F.a_pos,F.b_pos,(lt_div_iff₀ F.b_pos).mpr ?_,
    (div_lt_iff₀ F.b_pos).mpr ?_,(q _ (mem_insert_self ..)).1 E.property.2.2,heavy,?_,?_⟩
  · simp only [F,dilate]
    linarith only [mul_lt_mul_of_pos_left E.property.1 pt]
  · simp only [F,dilate]
    linarith only [mul_lt_mul_of_pos_left E.property.2.1 pt]
  · intro p z
    have d := q p (mem_insert_of_mem z)
    exact (em (inside E p)).elim (fun u => (d.1 u).ne) (fun u => (d.2 u).ne')
  · exact fun p z => (q p (mem_insert_of_mem (s z))).2 (miss p z)

end
end EpsNets3D.TwoB
