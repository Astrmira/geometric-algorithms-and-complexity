module

public import EpsNetsAnalysis.MedianStar
public import EpsNetsAnalysis.PoleObstruction

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


def disk (p : Plane) {R : ℝ} (hr : 0 < R) : Oval :=
  ⟨p.1,p.2,2*R,2*R,by positivity,by positivity⟩

theorem inside {E : Oval} {p : Plane} {R : ℝ} (hp : E.contains p) (le : E.maxAxis ≤ R) :
    (p.1-E.cx)^2 + (p.2-E.cy)^2 < R^2 := by
  have aux {x a : ℝ} (ha : 0 < a) (e : a ≤ R) : x^2 ≤ (x/a)^2 * R^2 := by
    calc
      x^2 = (x/a)^2 * a^2 := by rw [← mul_pow,div_mul_cancel₀ _ ha.ne']
      _ ≤ _ := mul_le_mul_of_nonneg_left (pow_le_pow_left₀ ha.le e 2) (sq_nonneg _)
  have he : ((p.1-E.cx)/E.a)^2 + ((p.2-E.cy)/E.b)^2 < 1 := by
    simpa only [sq,SemiAxisEllipse2.contains] using hp
  have hr := E.maxAxis_pos.trans_le le
  apply lt_of_le_of_lt (add_le_add (aux E.a_pos ((le_max2F_left _ _).trans le))
    (aux E.b_pos ((le_max2F_right _ _).trans le)))
  rw [← add_mul]
  exact mul_lt_of_lt_one_left (by positivity) he

theorem meet_disk {E : Oval} {x y : Plane} {R : ℝ} (hr : 0 < R) (hx : E.contains x)
    (hy : E.contains y) (le : E.maxAxis ≤ R) : (disk x hr).contains y := by
  have h : (y.1-x.1)^2 + (y.2-x.2)^2 < (2*R)^2 := by
    linarith only [inside hx le,inside hy le,sq_nonneg (x.1+y.1-2*E.cx),
      sq_nonneg (x.2+y.2-2*E.cy)]
  simpa only [SemiAxisEllipse2.contains,disk,sq] using
    (show ((y.1-x.1)/(2*R))^2 + ((y.2-x.2)/(2*R))^2 < 1 by
      rw [div_pow,div_pow,← add_div,div_lt_one (by positivity)]
      exact h)

variable {I : Type} [Fintype I] [Nonempty I]

theorem star_pole (X Y : I → Plane) (F : I → I → Oval)
    (hx : ∀ x y, (F x y).contains (X x)) (hy : ∀ x y, (F x y).contains (Y y))
    (fat : ∀ x y, (F x y).isTwoFat)
    (a i : I)
    (h : Fintype.card I ≤ 2*(univ.filter fun j => (F a j).maxAxis ≤ (F a i).maxAxis).card)
    (g : ∀ j, Fintype.card I ≤ 2*(univ.filter fun b => (F a i).maxAxis ≤ (F b j).maxAxis).card) :
    ∃ p : Plane, Fintype.card I ^ 2 ≤
      2500 * (univ.filter (fun z : I × I => (F z.1 z.2).contains p)).card := by
  let R := (F a i).maxAxis
  let B := disk (X a) (F a i).maxAxis_pos
  let T := univ.filter (fun z : I × I => (F a z.2).maxAxis ≤ R ∧ R ≤ (F z.1 z.2).maxAxis)
  have size : Fintype.card I ^ 2 ≤ 4*T.card := quarter (w := fun x y => (F x y).maxAxis) h g
  have ht : T.Nonempty := by
    have := Fintype.card_pos (α := I)
    exact card_pos.mp (by nlinarith)
  have hit' (z : I × I) (hz : z ∈ T) : ∃ p ∈ (microGrid625 B).toFinset, (F z.1 z.2).contains p := by
    obtain ⟨l,r⟩ := (mem_filter.mp hz).2
    have e : B.maxAxis = 2*R := by simp [B,R,disk,SemiAxisEllipse2.maxAxis,max2F]
    obtain ⟨p,hp,t⟩ := two_fat_grid625_piercesF B (F z.1 z.2) (Y z.2) (fat _ _)
      (by rw [e]; linarith only [r]) (meet_disk _ (hx a z.2) (hy a z.2) l) (hy _ _)
    exact ⟨p,List.mem_toFinset.mpr hp,t⟩
  obtain ⟨p,_,e⟩ := fraction T _ (fun p z => (F z.1 z.2).contains p) hit' ht
  refine ⟨p,?_⟩
  have m : (microGrid625 B).toFinset.card ≤ 625 :=
    (List.toFinset_card_le ..).trans (microGrid625_length B).le
  have c := e.trans (Nat.mul_le_mul m (card_le_card
    (filter_subset_filter (fun z : I × I => (F z.1 z.2).contains p) (subset_univ T))))
  linarith only [size,c]

/-- 二部完全图的每条边由包含其两端的二胖椭圆担任，则存在一点同时刺穿常数比例的边。 -/
theorem gather (X Y : I → Plane) (F : I → I → Oval)
    (hx : ∀ x y, (F x y).contains (X x)) (hy : ∀ x y, (F x y).contains (Y y))
    (fat : ∀ x y, (F x y).isTwoFat) :
    ∃ p : Plane, Fintype.card I ^ 2 ≤
      2500 * (univ.filter (fun z : I × I => (F z.1 z.2).contains p)).card := by
  let w := fun a : Bool × I => fun j => (if a.1 then F a.2 j else F j a.2).maxAxis
  obtain ⟨⟨b,a⟩,i,h,g⟩ := threshold w
  cases b
  · obtain ⟨p,e⟩ := star_pole Y X (fun x y => F y x) (fun x y => hy y x)
      (fun x y => hx y x) (fun x y => fat y x) a i h (fun j => g (true,j))
    refine ⟨p,e.trans (Nat.mul_le_mul_left _ ?_)⟩
    apply card_le_card_of_injOn Prod.swap
    · exact fun x hx => mem_filter.mpr ⟨mem_univ _,(mem_filter.mp hx).2⟩
    exact Prod.swap_injective.injOn
  exact star_pole X Y F hx hy fat a i h (fun j => g (false,j))

end
end EpsNets3D.DenseGrid
