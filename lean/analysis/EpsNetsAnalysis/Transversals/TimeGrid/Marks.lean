module

public import EpsNetsAnalysis.Transversals.TimeGrid.Damped

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}

/-- 对同一条查询，只对实际保留的标号及其时刻施加共同前段条件。 -/
structure Marks (R : I → ℕ → ℕ → ℝ) (f : I → ℕ) (A : Finset I) (D : ℕ)
    (K W z : ℝ) : Prop where
  times : ∀ x ∈ A,f x < D
  law : ∀ x ∈ A,Surface (R x) K
  level : ∀ x ∈ A,|R x (f x) (f x)-z| ≤ W
  agree : ∀ x ∈ A,∀ y ∈ A,f x ≤ f y → ∀ i ≤ f x,R x i (f y)=R y i (f y)

def Sparse (f : I → ℕ) (A : Finset I) (w h : ℝ) :=
  ∀ (Y : Finset I),Y ⊆ A → ∀ a b : ℕ,a ≤ b → (∀ x ∈ Y,a ≤ f x ∧ f x ≤ b) →
    (Y.card:ℝ) ≤ w*((b:ℝ)-a+h)

def lost (M W z : ℝ) (f : I → ℕ) (R : I → ℕ → ℕ → ℝ) (x : I) :=
  slow M (R x) (f x) (f x) < z-3*W

theorem Marks.restrict (g : Marks R f A D K W z) (s : Y ⊆ A) : Marks R f Y D K W z :=
  ⟨fun _ r => g.times _ (s r),fun _ r => g.law _ (s r),fun _ r => g.level _ (s r),
    fun _ r _ t => g.agree _ (s r) _ (s t)⟩

theorem Sparse.restrict (g : Sparse f A w h) (s : Y ⊆ A) : Sparse f Y w h :=
  fun _ t => g _ (t.trans s)

theorem Marks.jump (g : Marks R f A D K W z) (p : x ∈ A)
    (a : 0 ≤ W) (b : K ≤ W) (c : lost M W z f R x) :
    ∃ k,k < f x ∧ M*((f x:ℝ)-k) ≤ z ∧
      ∀ y ∈ A,f y ≤ k → M*((f x:ℝ)-k)+W ≤ (f x:ℝ)-f y := by
  obtain ⟨k,r,m⟩ := minimum M (R x) (f x) (f x)
  unfold lost at c
  rw [m,fee] at c
  have u : k < f x := by
    by_contra! q
    rw [le_antisymm r q] at c
    linarith only [c,(abs_le.mp (g.level x p)).1,a]
  refine ⟨k,u,by linarith only [c,(g.law x p).nonneg k (f x),a],?_⟩
  intro y j v
  have l := v.trans r
  have n := (g.law x p).up v (f x)
  rw [←g.agree y j x p l _ le_rfl] at n
  linarith only [n,c,b,(g.law y j).slope (f y) l,(abs_le.mp (g.level y j)).1]

theorem Marks.kept (g : Marks R f A D K W z) (p : x ∈ A) (a : 0 ≤ W)
    (r : ¬lost M W z f R x) : |slow M (R x) (f x) (f x)-z| ≤ 3*W := by
  unfold lost at r
  exact abs_le.mpr ⟨by linarith,by linarith only [a,(abs_le.mp (g.level x p)).2,slow_self M (R x) (f x) (f x)]⟩

end
end EpsNets3D.Transversals.TimeGrid
