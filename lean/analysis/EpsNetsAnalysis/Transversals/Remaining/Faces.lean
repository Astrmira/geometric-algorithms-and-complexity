module

public import EpsNetsAnalysis.Transversals.Remaining.Charges

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset

abbrev Board := D → Row
abbrev Plane := D → D → Bool

theorem tight {x y : D → ℕ} (h : ∀ i, x i ≤ y i) :
    (∑ i, x i) ≤ ∑ i, y i ∧ ((∑ i, x i) = ∑ i, y i → ∀ i, x i = y i) := by
  have h0 := h 0
  have h1 := h 1
  have h2 := h 2
  simp only [Fin.sum_univ_three]
  refine ⟨by omega,fun eq i => ?_⟩
  fin_cases i <;> simp <;> omega

def Admits (v : Board) (a b : Plane) : Prop :=
  ∀ y, (∀ i j, i ≠ j → bit (a y i) ≤ (v j y).val) ∧
       (∀ i, b y i = true → bit (a y i) < (v i y).val)

def score (a b : Plane) := ∑ y, ∑ i, (bit (a y i) + bit (b y i))
def weight (v : Board) := ∑ i, bill (v i)
def ones (v : Board) := ∑ i, left (v i)
def twos (v : Board) := ∑ i, right (v i)

theorem slab {v : Board} {a b : Plane} (valid : Admits v a b) :
    2*score a b ≤ 4+weight v ∧
    (2*score a b = 4+weight v → ones v = 1 ∧ twos v % 2 = 0) := by
  have c : score a b ≤ ∑ y, endpoint (fun i => v i y) :=
    (tight (x:=fun y => ∑ i, (bit (a y i) + bit (b y i)))
      (y:=fun y => endpoint (fun i => v i y))
      (fun y => outside _ _ _ (valid y).1 (valid y).2)).1
  have h := face v
  dsimp only at h
  unfold weight
  exact ⟨by omega,fun eq => h.2 (by omega)⟩

abbrev Cube := D → Board
abbrev Layer := D → Plane
def area (a b : Layer) := ∑ i, score (a i) (b i)
def price (f : Cube) := ∑ i, weight (f i)

theorem outside_total {f : Cube} {a b : Layer} (valid : ∀ i, Admits (f i) (a i) (b i)) :
    2*area a b ≤ 12+price f ∧
    (2*area a b = 12+price f →
      (∑ i, ones (f i)) = 3 ∧ (∑ i, twos (f i)) % 2 = 0) := by
  have t := tight (x:=fun i => 2*score (a i) (b i)) (y:=fun i => 4+weight (f i))
    (fun i => (slab (valid i)).1)
  have a1 : (∑ i, 2*score (a i) (b i)) = 2*area a b := by rw [area,mul_sum]
  have a2 : (∑ i, (4+weight (f i))) = 12+price f := by
    rw [price,sum_add_distrib]
    congr 1
  rw [a1,a2] at t
  refine ⟨t.1,fun eq => ?_⟩
  have h (i) := (slab (valid i)).2 (t.2 eq i)
  rw [Fin.sum_univ_three,Fin.sum_univ_three]
  have h0 := h 0
  have h1 := h 1
  have h2 := h 2
  omega

def Joins (f g : Cube) (b : Layer) : Prop :=
  ∀ z x, (∀ i j, i ≠ j → (f z x i).val + (g x z j).val ≤ 2) ∧
    ∀ i, b z x i = true → (f z x i).val + (g x z i).val < 2

def center (b : Layer) := ∑ z, ∑ x, ∑ y, bit (b z x y)

-- 中间线的两侧分别以 z 和 x 为外层下标。
theorem center_total {f g : Cube} {b : Layer} (h : Joins f g b) :
    2*center b + price f + price g ≤ 126 ∧
    (2*center b + price f + price g = 126 →
      (∑ z, ones (f z)) = ∑ x, twos (g x)) := by
  let c (z x : D) := 2*(∑ y, bit (b z x y)) + bill (f z x) + bill (g x z)
  have hc (z x : D) : c z x ≤ 14 ∧ (c z x = 14 → left (f z x) = right (g x z)) :=
    middle _ _ _ (h z x).1 (h z x).2
  have e : (∑ z, ∑ x, c z x) = 2*center b + price f + price g := by
    simp only [c,center,price,weight,sum_add_distrib,← mul_sum]
    rw [sum_comm (f:=fun z x => bill (g x z))]
  have bound (z) := tight (x:=c z) (y:=fun _ => 14) (fun x => (hc z x).1)
  have t := tight (x:=fun z => ∑ x, c z x) (y:=fun _ => ∑ _ : D, 14)
    (fun z => (bound z).1)
  rw [e, show (∑ _ : D, ∑ _ : D, (14:ℕ)) = 126 by simp only [Fin.sum_univ_three]; rfl] at t
  refine ⟨t.1,fun eq => ?_⟩
  unfold ones twos
  rw [sum_comm (f:=fun x z => right (g x z))]
  exact sum_congr rfl (fun z _ => sum_congr rfl
    (fun x _ => (hc z x).2 ((bound z).2 (t.2 eq z) x)))

/-- 任一可行标记至多遗漏 74 点。若达到 75，前向的 001 总数为三，
而反向的 112 总数为偶数。中间线的等号条件要求这两数相等。 -/
theorem parity {f g : Cube} {a b c d e : Layer}
    (front : ∀ z, Admits (f z) (a z) (b z))
    (back : ∀ x, Admits (g x) (d x) (e x))
    (link : Joins f g c) : area a b + center c + area d e ≤ 74 := by
  obtain ⟨h₁,t₁⟩ := outside_total front
  obtain ⟨h₂,t₂⟩ := outside_total back
  obtain ⟨h₃,t₃⟩ := center_total link
  by_contra! h
  have p := (t₁ (by omega)).1
  have q := (t₂ (by omega)).2
  have r := t₃ (by omega)
  omega

end EpsNets3D.Transversals.Ternary
