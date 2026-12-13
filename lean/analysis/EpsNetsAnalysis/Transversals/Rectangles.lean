module

public import EpsNetsAnalysis.Transversals.Trimming

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

abbrev Point := ℝ × ℝ

/-- 四个有向坐标的上界恰好确定闭包围盒。 -/
def axes : List (Point → ℝ) := [Prod.fst, fun p => -p.1, Prod.snd, fun p => -p.2]

def box (T : Finset Point) : Set Point := {y | hull axes T y}

/-- 允许开、闭、半开、无界和退化的轴平行矩形。 -/
def AxisRect (R : Set Point) : Prop :=
  ∀ T : Finset Point, (↑T : Set Point) ⊆ R → box T ⊆ R

theorem mem_box {T : Finset Point} {y : Point} :
    y ∈ box T ↔ (∃ x ∈ T, y.1 ≤ x.1) ∧ (∃ x ∈ T, x.1 ≤ y.1) ∧
      (∃ x ∈ T, y.2 ≤ x.2) ∧ (∃ x ∈ T, x.2 ≤ y.2) := by
  simp [box,hull,axes]

theorem rect_product {I J : Set ℝ} (hi : I.OrdConnected) (hj : J.OrdConnected) :
    AxisRect (I ×ˢ J) := by
  intro T h y hy
  obtain ⟨⟨a,ha,ya⟩,⟨b,hb,by'⟩,⟨c,hc,yc⟩,⟨d,hd,dy⟩⟩ := mem_box.mp hy
  exact ⟨hi.out (h hb).1 (h ha).1 ⟨by',ya⟩,hj.out (h hd).2 (h hc).2 ⟨dy,yc⟩⟩

theorem subset_box (T : Finset Point) : (↑T : Set Point) ⊆ box T :=
  fun y hy _ _ => ⟨y, hy, le_rfl⟩

theorem box_rect (T : Finset Point) : AxisRect (box T) := by
  intro U hu y hy f hf
  obtain ⟨z,hz,h1⟩ := hy f hf
  obtain ⟨x,hx,h2⟩ := hu hz f hf
  exact ⟨x,hx,h1.trans h2⟩

def mass (S : Finset Point) (w : Point → ℝ) (R : Set Point) : ℝ :=
  ∑ y ∈ S.filter (· ∈ R), w y

/-- 总稿 W6。权重没有有理性或一般位置要求。 -/
theorem four_draws (S : Finset Point) (w : Point → ℝ) (hw : ∀ y ∈ S, 0 ≤ w y)
    (hm : ∑ y ∈ S, w y = 1) {θ : ℝ} (ht : 0 < θ) (hl : θ ≤ 1) :
    (1-θ)^4 ≤ draws S w 4 (fun T => if θ ≤ mass S w (box T) then 1 else 0) := by
  have h := trim_lower axes S w θ (fun T => if θ ≤ mass S w (box T) then 1 else 0)
    ht hw (hl.trans hm.ge)
    (fun T => by split <;> norm_num) (fun T hT => by
      have he : θ ≤ mass S w (box T) := by
        unfold mass
        convert hT using 2
        ext y
        simp only [mem_filter]
        rfl
      simp [he])
  rw [hm] at h
  exact h

abbrev Family := Finset (Set Point)

def Valid (A : Family) : Prop :=
  ∀ R ∈ A, AxisRect R ∧ R.Nonempty

def Hits (A : Family) (U : Finset Point) : Prop :=
  ∀ R ∈ A, ∃ x ∈ U, x ∈ R

def Covers (A : Family) (S : Finset Point) (w : Point → ℝ) : Prop :=
  (∀ x ∈ S, 0 ≤ w x) ∧ ∀ R ∈ A, 1 ≤ mass S w R

def WeakNet (S : Finset Point) (w : Point → ℝ) (ε : ℝ) (U : Finset Point) : Prop :=
  ∀ R : Set Point, AxisRect R → ε ≤ mass S w R → ∃ x ∈ U, x ∈ R

/-- 给每个重迹取闭包围盒，得到一个可同时处理无限个查询的有限实例。 -/
def heavy (S : Finset Point) (w : Point → ℝ) (ε : ℝ) : Family :=
  (S.powerset.filter fun T => ε ≤ ∑ y ∈ T, w y).image box

theorem heavy_valid (S : Finset Point) (w : Point → ℝ) {ε : ℝ} (he : 0 < ε) :
    Valid (heavy S w ε) := by
  intro R hr
  obtain ⟨T,ht,rfl⟩ := mem_image.mp hr
  have ne : T.Nonempty := by
    by_contra ha
    have h := (mem_filter.mp ht).2
    rw [not_nonempty_iff_eq_empty.mp ha, sum_empty] at h
    exact he.not_ge h
  obtain ⟨x,hx⟩ := ne
  exact ⟨box_rect T,x,subset_box T hx⟩

theorem heavy_cover (S : Finset Point) (w : Point → ℝ) {ε : ℝ} (he : 0 < ε)
    (hw : ∀ y ∈ S, 0 ≤ w y) :
    Covers (heavy S w ε) S (fun y => w y / ε) := by
  refine ⟨fun y hy => div_nonneg (hw y hy) he.le,?_⟩
  intro R hr
  obtain ⟨T,ht,rfl⟩ := mem_image.mp hr
  obtain ⟨ts,th⟩ := mem_filter.mp ht
  unfold mass
  simp_rw [div_eq_mul_inv]
  rw [← sum_mul,← div_eq_mul_inv, le_div_iff₀ he,one_mul]
  refine th.trans (sum_le_sum_of_subset_of_nonneg ?_ (fun y hy _ => hw y (mem_filter.mp hy).1))
  intro y hy
  exact mem_filter.mpr ⟨mem_powerset.mp ts hy,subset_box T hy⟩

theorem weak_of_hits {S U : Finset Point} {w : Point → ℝ} {ε : ℝ}
    (h : Hits (heavy S w ε) U) : WeakNet S w ε U := by
  intro R hr hm
  let T := S.filter (· ∈ R)
  have ht : box T ∈ heavy S w ε := mem_image.mpr
    ⟨T,mem_filter.mpr ⟨mem_powerset.mpr (filter_subset _ _),hm⟩,rfl⟩
  obtain ⟨x,hx,xm⟩ := h (box T) ht
  exact ⟨x,hx,hr T (fun _ hy => (mem_filter.mp hy).2) xm⟩

/-- 在任意有限样本上，单点闭矩形强制选取每一个质量达到阈值的原子。 -/
theorem heavy_atom {S U : Finset Point} {w : Point → ℝ} {ε : ℝ}
    (h : WeakNet S w ε U) (x : Point) (hx : x ∈ S) (ht : ε ≤ w x) : x ∈ U := by
  have eq : box {x} = {x} := by
    ext z
    simp only [mem_box,mem_singleton,exists_eq_left,Set.mem_singleton_iff]
    exact ⟨fun ⟨a,b,c,d⟩ => Prod.ext (le_antisymm a b) (le_antisymm c d),
      fun e => by subst z; exact ⟨le_rfl,le_rfl,le_rfl,le_rfl⟩⟩
  have he : S.filter (· ∈ box {x}) = {x} := by
    ext z
    simp only [eq, mem_filter, Set.mem_singleton_iff,mem_singleton]
    exact ⟨And.right, fun a => ⟨a.symm ▸ hx,a⟩⟩
  obtain ⟨y,hy,yx⟩ := h _ (box_rect {x}) (by rwa [mass,he,sum_singleton])
  rw [eq,Set.mem_singleton_iff] at yx
  exact yx ▸ hy

theorem weak_lower {ε : ℝ} (he : 0 < ε) (hu : ε ≤ 1) :
    ∃ (S : Finset Point) (w : Point → ℝ), (∀ x ∈ S, 0 ≤ w x) ∧
      (∑ x ∈ S, w x) = 1 ∧ ∀ U, WeakNet S w ε U → ⌊1/ε⌋₊ ≤ U.card := by
  let n := ⌊1/ε⌋₊
  let S : Finset Point := (range n).image fun i : ℕ => ((i:ℝ),0)
  have sc : S.card = n := by
    unfold S
    rw [card_image_of_injective _ (by
      intro i j e
      exact Nat.cast_injective (R := ℝ) (congrArg Prod.fst e)),card_range]
  have np : 0 < n := Nat.floor_pos.mpr ((le_div_iff₀ he).mpr (by simpa using hu))
  have np' : (0:ℝ) < n := by exact_mod_cast np
  have en : ε ≤ 1/(n:ℝ) := (le_div_iff₀ np').mpr (by
    rw [mul_comm]
    exact (le_div_iff₀ he).mp (Nat.floor_le (by positivity)))
  refine ⟨S,fun _ => 1/(n:ℝ),fun _ _ => by positivity,?_,?_⟩
  · rw [sum_const,nsmul_eq_mul,sc,mul_one_div,div_self np'.ne']
  · intro U hU
    exact sc.ge.trans (card_le_card (show S ⊆ U from fun x hx => heavy_atom hU x hx en))

end
end EpsNets3D.Transversals
