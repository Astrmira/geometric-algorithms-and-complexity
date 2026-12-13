module

public import EpsNetsAnalysis.TwoB.GridTable

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


open Upper
variable {A B : Type} {f : A → Pt → Prop} {g : B → Pt → Prop}
  {P N : Finset Pt} {l h ε c : ℝ}

def SameTable (f : A → Pt → Prop) (g : B → Pt → Prop) (P : Finset Pt) :=
  (∀ i, ∃ j, ∀ p ∈ P, f i p ↔ g j p) ∧ (∀ j, ∃ i, ∀ p ∈ P, f i p ↔ g j p)

theorem SameTable.strong (m : SameTable f g P) :
    StrongNetAtLeast f ε P N ↔ StrongNetAtLeast g ε P N := by
  constructor
  · intro a
    refine ⟨a.1,fun j h => ?_⟩
    obtain ⟨i,e⟩ := m.2 j
    obtain ⟨p,u,v⟩ := a.2 i (by rwa [filter_congr e])
    exact ⟨p,u,(e p (a.1 u)).mp v⟩
  · intro a
    refine ⟨a.1,fun i h => ?_⟩
    obtain ⟨j,e⟩ := m.1 i
    obtain ⟨p,u,v⟩ := a.2 j (by rwa [← filter_congr e])
    exact ⟨p,u,(e p (a.1 u)).mpr v⟩

theorem SameTable.strict (m : SameTable f g P) :
    StrongNet f ε P N ↔ StrongNet g ε P N :=
  ⟨lift_net m.2,lift_net fun i => by
    obtain ⟨j,e⟩ := m.1 i
    exact ⟨j,fun p u => (e p u).symm⟩⟩

/-- 固定一个轴比或任意闭区间，开闭混合族和纯开族在每个有限点集上完全等价。 -/
theorem window_open_table (l h : ℝ) (P : Finset Pt) :
    SameTable (windowHit (l := l) (h := h)) (bucketQuery l h) P := by
  constructor
  · rintro ⟨E,c⟩
    obtain ⟨u,v,m⟩ := strict_dilation (Subtype.val : ↥P → Pt) E.val c
    let F := dilate E.val u v
    have g : l*F.b ≤ F.a := by
      simp only [F,dilate]
      linarith only [mul_le_mul_of_nonneg_left E.property.1 v.le]
    have k : F.a ≤ h*F.b := by
      simp only [F,dilate]
      linarith only [mul_le_mul_of_nonneg_left E.property.2 v.le]
    refine ⟨⟨F,g,k⟩,fun p a => ?_⟩
    have w := m ⟨p,a⟩
    rw [bucketQuery,← radial_lt]
    exact ⟨w.1,fun x => by_contra fun y => (w.2 y).not_ge x.le⟩
  · intro E
    exact ⟨(E,false),fun p _ => radial_lt _ _⟩

abbrev InnerWindow (l h : ℝ) :=
  { E : Ell // l*E.b < E.a ∧ E.a < h*E.b }

def innerQuery (l h : ℝ) (c : Bool) (E : InnerWindow l h) (p : Pt) := hit c E.val p

/-- 正宽桶即使删除两个端点并指定开闭，全部可用的网仍然不变。 -/
theorem window_inner_table (e : l < h) (P : Finset Pt) (d : Bool) :
    SameTable (windowHit (l := l) (h := h)) (innerQuery l h d) P := by
  constructor
  · rintro ⟨E,c⟩
    obtain ⟨F,g,k,m⟩ := Integral.strict_interior e P E c
    refine ⟨⟨F,g,k⟩,fun p a => ?_⟩
    have w := m p a
    change hit c E.val p ↔ hit d F p
    cases d
    · exact ⟨w.1,fun x => by_contra fun y => (w.2 y).not_ge (le_of_lt x)⟩
    · exact ⟨fun x => (w.1 x).le,fun x => by_contra fun y => (w.2 y).not_ge x⟩
  · intro E
    exact ⟨(⟨E.val,E.property.1.le,E.property.2.le⟩,d),fun _ _ => Iff.rfl⟩

def fatQuery (c : ℝ) (E : {E : Ell // E.isFat c}) (p : Pt) := E.val.contains p

theorem fat_table (u : 0 < c) (P : Finset Pt) :
    SameTable (fatQuery c) (bucketQuery (1/c) c) P := by
  have e (E : Ell) : 1/c*E.b ≤ E.a ↔ E.b ≤ c*E.a := by
    rw [div_mul_eq_mul_div,one_mul,div_le_iff₀ u,mul_comm]
  constructor
  · intro E
    exact ⟨⟨E.val,(e E.val).mpr E.property.2,E.property.1⟩,fun _ _ => Iff.rfl⟩
  · intro E
    exact ⟨⟨E.val,E.property.2,(e E.val).mp E.property.1⟩,fun _ _ => Iff.rfl⟩

theorem same_worst (m : ∀ P, SameTable f g P) (ε : ℝ) :
    worst f ε = worst g ε ∧ (attains f ε ↔ attains g ε) ∧ (Fits f ε ↔ Fits g ε) := by
  have e : optimum f ε = optimum g ε := by
    funext P
    unfold optimum netSizes
    simp only [(m P).strong]
  have w : worst f ε = worst g ε := by unfold worst optima; rw [e]
  refine ⟨w,?_,?_⟩
  · unfold attains
    simp only [w,(m _).strong]
  · unfold Fits
    simp only [w,(m _).strong]

theorem fat_exact_order (hc : 1 ≤ c) :
    ∃ C : ℝ, 0 < C ∧ ∀ ε : ℝ, 0 < ε → ε < 1 →
      attains (fatQuery c) ε ∧ Fits (fatQuery c) ε ∧
      ((if c = 1 then 1 else invAck (1/ε):ℕ):ℝ)/(1600000*ε) < worst (fatQuery c) ε ∧
      (worst (fatQuery c) ε:ℝ) ≤ C*(if c = 1 then 1 else invAck (1/ε):ℕ)/ε := by
  have u := zero_lt_one.trans_le hc
  have b : 1/c ≤ 1 := (div_le_one u).mpr hc
  have j : 1/c = c ↔ c = 1 :=
    ⟨fun w => le_antisymm (w ▸ b) hc,fun w => by rw [w,div_one]⟩
  obtain ⟨C,k,z⟩ := exact_order (one_div_pos.mpr u) (b.trans hc)
  refine ⟨C,k,fun ε ep eu => ?_⟩
  obtain ⟨w,a,d⟩ := same_worst (fat_table u) ε
  rw [w,a,d]
  simpa only [loss,j] using z ε ep eu

end
end EpsNets3D.TwoB
