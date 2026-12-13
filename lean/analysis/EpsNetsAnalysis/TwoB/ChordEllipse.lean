module

public import EpsNetsAnalysis.TwoB.ChordPoint

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset


abbrev Ell := SemiAxisEllipse2 ℝ

def Normal (E : Ell) : Prop := E.b ≤ E.a ∧ E.a ≤ 2*E.b
def coords (E : Ell) (p : Pt) : Pt := ((p.1-E.cx)/E.a,(p.2-E.cy)/E.b)

variable {E F : Ell} {p q z x y : Pt}

theorem coords_inj (E : Ell) : Function.Injective (coords E) := by
  intro p q e
  have h := congrArg Prod.fst e
  have k := congrArg Prod.snd e
  simp only [coords,div_left_inj₀ E.a_pos.ne',div_left_inj₀ E.b_pos.ne',
    sub_left_inj] at h k
  exact Prod.ext h k

theorem Segment.transform (h : Segment p q z) (E : Ell) :
    Segment (coords E p) (coords E q) (coords E z) := by
  obtain ⟨d,a,l,r,rfl⟩ := h
  refine ⟨(coords_inj E).ne d,a,l,r,?_⟩
  apply Prod.ext <;> simp only [coords,blend] <;> ring

theorem coords_sq (E : Ell) (p : Pt) : pairSq (coords E p) = radialSq E p := rfl

theorem Segment.contains (h : Segment p q z)
    (hp : radialSq E p < 1) (hq : radialSq E q < 1) : radialSq E z < 1 := by
  obtain ⟨u,r,s,eu,rp,sp,ep,eq⟩ := (h.transform E).unit
  rw [← coords_sq, ep,pair_along _ _ _ eu] at hp
  rw [← coords_sq, eq,pair_along _ _ _ eu] at hq
  have e : BothIn (1-pairSq (coords E z)) 1 (dot (twice (coords E z)) u) r s :=
    ⟨by linarith only [hp],by linarith only [hq]⟩
  rw [← coords_sq]
  linarith only [e.middle rp sp,mul_pos rp sp]

theorem coords_val (E F : Ell) (p : Pt) :
    valQ ((E.a/F.a)^2) ((E.b/F.b)^2) (coords E (F.cx,F.cy)) (coords E p) = radialSq F p := by
  have ha := E.a_pos
  have hb := E.b_pos
  have hc := F.a_pos
  have hd := F.b_pos
  simp only [valQ,quad,diff,coords,radialSq]
  field_simp
  ring

theorem Narrow.of_axes (a : Normal E) (b : Normal F) (big : 200*E.a ≤ F.a) :
    Narrow ((E.a/F.a)^2) ((E.b/F.b)^2) (max ((E.a/F.a)^2) ((E.b/F.b)^2)) := by
  have ha := E.a_pos
  have hb := E.b_pos
  have hc := F.a_pos
  have hd := F.b_pos
  have l : E.a/F.a ≤ 2*(E.b/F.b) := by
    rw [← mul_div_assoc]
    exact (div_le_div_iff₀ hc hd).mpr
      (mul_le_mul a.2 b.1 hd.le (by positivity))
  have r : E.b/F.b ≤ 2*(E.a/F.a) := by
    rw [← mul_div_assoc,div_le_div_iff₀ hd hc]
    linarith only [mul_le_mul a.1 b.2 hc.le ha.le]
  have u := pow_le_pow_left₀ (by positivity) l 2
  have v := pow_le_pow_left₀ (by positivity) r 2
  have q : E.a/F.a ≤ 1/200 := (div_le_iff₀ hc).mpr (by linarith)
  have q' := pow_le_pow_left₀ (by positivity) q 2
  refine ⟨lt_max_of_lt_left (by positivity),max_le ?_ ?_,max_le ?_ ?_,max_le ?_ ?_,
    le_max_left _ _,le_max_right _ _⟩
  all_goals linarith only [q',u,v,sq_nonneg (E.a/F.a),sq_nonneg (E.b/F.b)]

theorem Normal.non_cross (a : Normal E) (b : Normal F) (big : 200*E.a ≤ F.a)
    (h : Segment p q z) (h' : Segment x y z)
    (ip : radialSq E p < 1) (iq : radialSq E q < 1)
    (ox : 1 < radialSq E x) (oy : 1 < radialSq E y)
    (op : 1 < radialSq F p) (oq : 1 < radialSq F q)
    (ix : radialSq F x < 1) (iy : radialSq F y < 1) : False := by
  apply (Narrow.of_axes a b big).chords (c := coords E (F.cx,F.cy))
    (h.transform E) (h'.transform E) ip iq ox oy
  all_goals rwa [coords_val]

theorem inner_bounds (h : radialSq E p < 1) :
    |p.1-E.cx| < E.a ∧ |p.2-E.cy| < E.b := by
  have a : |(p.1-E.cx)/E.a| < 1 := by
    have q : ((p.1-E.cx)/E.a)^2 < 1 :=
      lt_of_le_of_lt (le_add_of_nonneg_right (sq_nonneg _)) h
    exact abs_lt.mpr (by constructor <;> nlinarith)
  have b : |(p.2-E.cy)/E.b| < 1 := by
    have q : ((p.2-E.cy)/E.b)^2 < 1 :=
      lt_of_le_of_lt (le_add_of_nonneg_left (sq_nonneg _)) h
    exact abs_lt.mpr (by constructor <;> nlinarith)
  rw [abs_div,abs_of_pos E.a_pos,div_lt_one E.a_pos] at a
  rw [abs_div,abs_of_pos E.b_pos,div_lt_one E.b_pos] at b
  exact ⟨a,b⟩

def Simultaneous (E F : Ell) := ∃ p, radialSq E p < 1 ∧ radialSq F p < 1

theorem Simultaneous.near (h : Simultaneous E F) :
    |E.cx-F.cx| < E.a+F.a ∧ |E.cy-F.cy| < E.b+F.b := by
  obtain ⟨p,a,b⟩ := h
  obtain ⟨i,j⟩ := inner_bounds a
  obtain ⟨x,y⟩ := inner_bounds b
  simp only [abs_lt] at *
  constructor <;> constructor <;> linarith

end
end EpsNets3D.TwoB.Upper
