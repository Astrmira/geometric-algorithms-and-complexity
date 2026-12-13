module

public import EpsNetsAnalysis.TwoB.ChartOpen

@[expose] public section

namespace EpsNets3D.TwoB.Integral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Upper

abbrev Vertex := ℤ × ℤ

/-- 依次为整中心、水平半轴和竖直半轴。 -/
structure Frame where
  x : ℤ
  y : ℤ
  a : ℤ
  b : ℤ
  deriving DecidableEq

def sign (E : Frame) (p : Vertex) : ℤ :=
  (p.1 - E.x)^2 * E.b^2 + (p.2 - E.y)^2 * E.a^2 - E.a^2 * E.b^2

def Valid (l h : ℝ) (E : Frame) :=
  0 < E.a ∧ 0 < E.b ∧ l*(E.b:ℝ) < E.a ∧ (E.a:ℝ) < h*E.b

variable {l h : ℝ}

def ix (r x : ℝ) : ℤ := ⌊x/r⌋
def snap (r x : ℝ) := r*(ix r x:ℝ)
def point (r : ℝ) (p : Pt) : Vertex := (ix r p.1,ix r p.2)
def frame (r : ℝ) (E : Ell) : Frame :=
  ⟨ix r E.cx,ix r E.cy,ix r E.a,ix r E.b⟩

theorem snap_lim (x : ℝ) : Tendsto (fun r : ℝ => snap r x) (𝓝[>] (0:ℝ)) (𝓝 x) := by
  have rpos : ∀ᶠ r in 𝓝[>] (0:ℝ), 0 < r := self_mem_nhdsWithin
  refine tendsto_of_tendsto_of_tendsto_of_le_of_le' (shift_limit x (-1)) tendsto_const_nhds
    (rpos.mono ?_) (rpos.mono ?_)
  · intro r pr
    have a := (div_lt_iff₀ pr).mp (Int.lt_floor_add_one (x/r))
    simp only [snap,ix]
    linarith
  · intro r pr
    unfold snap ix
    rw [mul_comm]
    exact (le_div_iff₀ pr).mp (Int.floor_le _)

theorem ix_ne (x y : ℝ) (u : x ≠ y) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), ix r x ≠ ix r y := by
  rcases u.lt_or_gt with v|v
  · exact ((snap_lim x).eventually_lt (snap_lim y) v).mono fun r a e =>
      a.ne (by simp [snap,e])
  · exact ((snap_lim y).eventually_lt (snap_lim x) v).mono fun r a e =>
      a.ne (by simp [snap,e])

theorem point_inj (P : Finset Pt) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), Set.InjOn (point r) ↑P := by
  have u : ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ x y : ↥P, point r x.val = point r y.val → x.val = y.val := by
    refine eventually_all.mpr (fun x => eventually_all.mpr (fun y => ?_))
    by_cases a : x.val.1 = y.val.1
    · by_cases b : x.val.2 = y.val.2
      · exact Eventually.of_forall fun _ _ => Prod.ext a b
      exact (ix_ne _ _ b).mono fun _ n e => (n (congrArg Prod.snd e)).elim
    exact (ix_ne _ _ a).mono fun _ n e => (n (congrArg Prod.fst e)).elim
  exact u.mono fun _ a x m y n e => a ⟨x,m⟩ ⟨y,n⟩ e

theorem good_lim (E : Ell) (a : l*E.b < E.a) (b : E.a < h*E.b) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), Valid l h (frame r E) := by
  have u := snap_lim E.a
  have v := snap_lim E.b
  have rpos : ∀ᶠ r in 𝓝[>] (0:ℝ), 0 < r := self_mem_nhdsWithin
  filter_upwards [rpos,u.eventually_const_lt E.a_pos,v.eventually_const_lt E.b_pos,
    ((v.const_mul l).eventually_lt u a),(u.eventually_lt (v.const_mul h) b)] with r p i j m n
  simp only [Valid,frame]
  simp only [snap] at i j m n
  refine ⟨?_,?_,?_,?_⟩
  · exact_mod_cast pos_of_mul_pos_right i p.le
  · exact_mod_cast pos_of_mul_pos_right j p.le
  · exact lt_of_mul_lt_mul_left (by linarith only [m]) p.le
  · exact lt_of_mul_lt_mul_left (by linarith only [n]) p.le

theorem sign_lim (p : Pt) (E : Ell) :
    Tendsto (fun r => r^4 * (sign (frame r E) (point r p):ℝ)) (𝓝[>] (0:ℝ))
      (𝓝 ((radialSq E p-1)*E.a^2*E.b^2)) := by
  have u := (snap_lim p.1).sub (snap_lim E.cx)
  have v := (snap_lim p.2).sub (snap_lim E.cy)
  have a := (snap_lim E.a).pow 2
  have b := (snap_lim E.b).pow 2
  have e : (radialSq E p-1)*E.a^2*E.b^2 =
      (p.1-E.cx)^2*E.b^2+(p.2-E.cy)^2*E.a^2-E.a^2*E.b^2 := by
    have i := E.a_pos
    have j := E.b_pos
    unfold radialSq
    field_simp
  rw [e]
  refine ((((u.pow 2).mul b).add ((v.pow 2).mul a)).sub (a.mul b)).congr' ?_
  refine Eventually.of_forall fun r => ?_
  simp only [snap,sign,point,frame,Int.cast_sub,Int.cast_add,Int.cast_mul,Int.cast_pow]
  ring

def Matches (b : Prop) (E : Frame) (p : Vertex) :=
  (b → sign E p < 0) ∧ (¬b → 0 < sign E p)

theorem signs {p : Pt} {E : Ell} {b : Prop} (a : strictMatch b E p) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), Matches b (frame r E) (point r p) := by
  have u := sign_lim p E
  have v := pow_pos E.a_pos 2
  have w := pow_pos E.b_pos 2
  by_cases q : b
  · have e := mul_neg_of_neg_of_pos (mul_neg_of_neg_of_pos (sub_neg.mpr (a.1 q)) v) w
    refine (u.eventually_lt_const e).mono fun r h => ⟨fun _ => ?_,fun n => (n q).elim⟩
    exact_mod_cast neg_of_mul_neg_right h (by positivity)
  · have e := mul_pos (mul_pos (sub_pos.mpr (a.2 q)) v) w
    refine (u.eventually_const_lt e).mono fun r h => ⟨fun n => (q n).elim,fun _ => ?_⟩
    exact_mod_cast pos_of_mul_pos_right h (by positivity)

end
end EpsNets3D.TwoB.Integral
