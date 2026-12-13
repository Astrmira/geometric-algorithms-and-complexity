module

public import EpsNetsAnalysis.TwoB.SmoothCode

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

variable {I J : Type} {u v l h ρ η δ : ℝ}

def rescale (u v : ℝ) (p : Pt) : Pt := (u*p.1,v*p.2)

def rebase (hu : 0 < u) (hv : 0 < v) (E : Ell) : Ell :=
  ⟨u*E.cx,v*E.cy,u*E.a,v*E.b,mul_pos hu E.a_pos,mul_pos hv E.b_pos⟩

theorem radial_rebase (hu : 0 < u) (hv : 0 < v) (E : Ell) (p : Pt) :
    radialSq (rebase hu hv E) (rescale u v p) = radialSq E p := by
  simp only [radialSq,rebase,rescale,← mul_sub,mul_div_mul_left _ _ hu.ne',mul_div_mul_left _ _ hv.ne']

structure SizeFits (l h u v ρ δ η : ℝ) : Prop where
  x : u*η < ρ
  y : v*η < ρ
  low : l*v < u*(1-η)
  high : u*(1+η) < h*v
  time : η < δ

theorem scale_size (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v)
    (b : 0 < ρ) (d : 0 < δ) : ∃ k, SizeFits l h u v ρ δ (radius k) := by
  let a := min (min (ρ/u) (ρ/v)) (min (min ((u-l*v)/u) ((h*v-u)/u)) δ)
  have p : 0 < a := by
    have := sub_pos.mpr lo
    have := sub_pos.mpr hi
    unfold a
    positivity
  obtain ⟨k,e⟩ := exists_nat_one_div_lt p
  change radius k < a at e
  simp only [a,lt_min_iff,lt_div_iff₀ hu,lt_div_iff₀ hv] at e
  obtain ⟨⟨x,y⟩,⟨⟨s,w⟩,z⟩⟩ := e
  exact ⟨k,by constructor <;> linarith⟩

theorem size_one {a t : ℝ} (ha : 0 < a) (w : a*η < ρ) (e : |t| < η) :
    |a*t| < ρ := by
  rw [abs_mul,abs_of_pos ha]
  exact (mul_lt_mul_of_pos_left e ha).trans w

theorem size_diff {a t r : ℝ} (ha : 0 < a) (w : a*η < ρ) (e : |t-r| < η) :
    |a*t-a*r| < ρ := by
  rw [← mul_sub]
  exact size_one ha w e

theorem rebase_near (hu : 0 < u) (hv : 0 < v) (w : SizeFits l h u v ρ δ η)
    {E : Ell} (e : Near (1-η) (1+η) 1 1 η E) : Near l h u v ρ (rebase hu hv E) := by
  obtain ⟨lo,hi,q,x,y,a,b⟩ := e
  simp only [one_mul] at a b
  refine ⟨?_,?_,?_,size_one hu w.x x,size_one hv w.y y,size_diff hu w.x a,size_diff hv w.y b⟩
  · change l*(v*E.b) < u*E.a
    linarith only [mul_lt_mul_of_pos_right w.low E.b_pos,mul_lt_mul_of_pos_left lo hu]
  · change u*E.a < h*(v*E.b)
    linarith only [mul_lt_mul_of_pos_right w.high E.b_pos,mul_lt_mul_of_pos_left hi hu]
  have t := radial_rebase hu hv E (0,0)
  simp only [rescale,mul_zero] at t
  rwa [← radial_lt,t,radial_lt]

theorem rebase_placed (hu : 0 < u) (hv : 0 < v) (w : SizeFits l h u v ρ δ η)
    {p : I → Pt} (a : Placed 1 1 η p) : Placed u v ρ (rescale u v ∘ p) := by
  intro i
  obtain ⟨⟨x,y⟩,m,n,e,d,z⟩ := a i
  refine ⟨⟨?_,?_⟩,m/u,n/v,div_pos e hu,div_pos d hv,fun j h => ?_⟩
  · simpa only [Function.comp_apply,rescale,mul_one] using size_diff hu w.x x
  · simpa only [Function.comp_apply,rescale,mul_one] using size_diff hv w.y y
  have t (i : I) : lin (m/u) (n/v) ((rescale u v ∘ p) i) = lin m n (p i) := by
    simp only [lin,Function.comp_apply,rescale]
    field_simp
  simpa only [t] using z j h

theorem represented.scale {B : J → I → Prop} {F : ℝ → ℝ}
    (hu : 0 < u) (hv : 0 < v) (w : SizeFits l h u v ρ δ η)
    (m : represented B 1 1 (1-η) (1+η) η η F) :
    represented B u v l h ρ δ F := by
  obtain ⟨p,E,a,j,q⟩ := m
  refine ⟨rescale u v ∘ p,fun k => ⟨rebase hu hv (E k).val,rebase_near hu hv w (E k).property⟩,
    rebase_placed hu hv w a,?_,?_⟩
  · intro i
    obtain ⟨s,b,d,e⟩ := j i
    refine ⟨s,b,d.trans w.time,?_⟩
    simp only [Function.comp_apply,e,rescale,one_mul]
  intro i k
  change strictMatch _ (rebase hu hv _) (rescale u v _)
  rw [strictMatch,radial_rebase hu hv]
  exact q i k

end
end EpsNets3D.TwoB.Patch
