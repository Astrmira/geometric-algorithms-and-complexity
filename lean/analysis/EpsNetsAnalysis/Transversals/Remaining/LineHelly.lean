module

public import EpsNetsAnalysis.Transversals.Diagram.Improve
public import EpsNetsAnalysis.Transversals.Diagram.Count
public import Mathlib.Tactic.Choose

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset
open scoped Classical

-- 只取每对区间的一个共同见证，避免对无界开区间取端点。
def Segment (P : ℝ → Prop) :=
  ∀ x y z, P x → P y → x ≤ z → z ≤ y → P z

theorem line {J : Type} [Fintype J] (P : J → ℝ → Prop)
    (s : ∀ j, Segment (P j))
    (pair : ∀ j k, ∃ x, P j x ∧ P k x) : ∃ x, ∀ j, P j x := by
  cases isEmpty_or_nonempty J with
  | inl e => exact ⟨0,fun j => isEmptyElim j⟩
  | inr e =>
    choose z t using pair
    let T := (univ : Finset (J × J)).image (fun p => z p.1 p.2)
    have hz (i j) : z i j ∈ T := mem_image.mpr ⟨(i,j),mem_univ _,rfl⟩
    have mins (i) : ∃ x ∈ T, P i x ∧ ∀ y ∈ T, P i y → x ≤ y := by
      obtain ⟨x,h,b⟩ := exists_min_image (T.filter (P i)) id
        ⟨z i i,mem_filter.mpr ⟨hz ..,(t i i).1⟩⟩
      exact ⟨x,(mem_filter.mp h).1,(mem_filter.mp h).2,
        fun y m a => b y (mem_filter.mpr ⟨m,a⟩)⟩
    choose x _ a b using mins
    obtain ⟨i,_,l⟩ := exists_max_image univ x univ_nonempty
    exact ⟨x i,fun j => s j _ _ _ (a j) (t i j).2 (l j (mem_univ _))
      (b i _ (hz i j) (t i j).1)⟩

def Flat (P : ℝ → ℝ → Prop) :=
  ∀ x y z w a b : ℝ, 0 ≤ a → 0 ≤ b → a+b = 1 →
    P x y → P z w → P (a*x+b*z) (a*y+b*w)

theorem coords {x y z : ℝ} (l : x ≤ z) (h : z ≤ y) :
    ∃ a b : ℝ, 0 ≤ a ∧ 0 ≤ b ∧ a+b = 1 ∧ a*x+b*y = z := by
  rcases (l.trans h).eq_or_lt with e|e
  · exact ⟨1,0,by norm_num,by norm_num,by norm_num,by linarith⟩
  have p := sub_pos.mpr e
  refine ⟨(y-z)/(y-x),(z-x)/(y-x),div_nonneg (sub_nonneg.mpr h) p.le,
    div_nonneg (sub_nonneg.mpr l) p.le,?_,?_⟩ <;> field_simp <;> ring

-- 对平面只需四重相交，先投影两两交集，再在选出的竖线上取一次交。
theorem plane {J : Type} [Fintype J] (P : J → ℝ → ℝ → Prop)
    (s : ∀ j, Flat (P j))
    (four : ∀ i j k l, ∃ x y, P i x y ∧ P j x y ∧ P k x y ∧ P l x y) :
    ∃ x y, ∀ j, P j x y := by
  let Q (t : J × J) (x : ℝ) := ∃ y, P t.1 x y ∧ P t.2 x y
  have v (t) : Segment (Q t) := by
    rintro x y z ⟨u,h,k⟩ ⟨w,f,g⟩ lo hi
    obtain ⟨a,b,ha,hb,l,rfl⟩ := coords lo hi
    exact ⟨_,s _ _ _ _ _ _ _ ha hb l h f,s _ _ _ _ _ _ _ ha hb l k g⟩
  have g (t t' : J × J) : ∃ x, Q t x ∧ Q t' x := by
    obtain ⟨x,y,h,k,f,m⟩ := four t.1 t.2 t'.1 t'.2
    exact ⟨x,⟨y,h,k⟩,y,f,m⟩
  obtain ⟨x,u⟩ := line Q v g
  refine ⟨x,line (fun j => P j x) ?_ (fun j k => u (j,k))⟩
  intro j y z w p q a b
  obtain ⟨l,r,hl,hr,e,rfl⟩ := coords a b
  have h := s j _ _ _ _ _ _ hl hr e p q
  rwa [← add_mul,e,one_mul] at h

end EpsNets3D.Transversals.Ratios
