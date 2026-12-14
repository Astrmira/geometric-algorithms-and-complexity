module

public import EpsNetsAnalysis.Transversals.WordPlane.Generic

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


/-- 任意有限个检验同时取得非零值，恒等为零的检验除外。 -/
theorem faithful [Fintype J] (f : J → (I → ℝ) → ℝ) (p : ∀ j,Smooth (f j)) :
    ∃ u,∀ j,f j u=0 → ∀ v,f j v=0 := by
  obtain ⟨u,h⟩ := generic (univ.filter fun j => ∃ v,f j v ≠ 0) f p
    (fun _ m => (mem_filter.mp m).2)
  exact ⟨u,fun j a v => by
    by_contra t
    exact h j (mem_filter.mpr ⟨mem_univ _,v,t⟩) a⟩

variable [Fintype I] {u : A → ℝ}

def image (u : A → ℝ) (p : I → ℝ) (x : I → A) := ∑ i,p i*u (x i)

theorem image_smooth (u : A → ℝ) (x : I → A) : Smooth (fun p => image u p x) :=
  Smooth.sum univ (fun i p => p i*u (x i)) (fun _ => (Smooth.coord _).mul (.const _))

theorem image_eq (u : A → ℝ) (x : I → A) (i : I) :
    image u (fun j => if j=i then 1 else 0) x=u (x i) := by
  simp [image,ite_mul]

theorem horizontal [Fintype A] (h : Function.Injective u) :
    ∃ p : I → ℝ,Function.Injective (image u p) := by
  obtain ⟨p,hp⟩ := faithful (fun e : (I → A) × (I → A) => fun p =>
    image u p e.1-image u p e.2) (fun e => (image_smooth _ _).sub (image_smooth _ _))
  refine ⟨p,fun x y a => ?_⟩
  funext i
  apply h
  have t := hp (x,y) (sub_eq_zero.mpr a) (fun j => if j=i then 1 else 0)
  simpa [image_eq,sub_eq_zero] using t

def turn (X Y : J → ℝ) (x y z : J) := (X x-X y)*(Y x-Y z)-(X x-X z)*(Y x-Y y)

theorem vertical [Fintype A] (u : A → ℝ) (X : (I → A) → ℝ) :
    ∃ p : I → ℝ,∀ x y z,turn X (image u p) x y z=0 →
      ∀ i,turn X (fun w => u (w i)) x y z=0 := by
  obtain ⟨p,h⟩ := faithful (fun e : (I → A) × (I → A) × (I → A) =>
    fun p => turn X (image u p) e.1 e.2.1 e.2.2)
      (fun e => ((Smooth.const _).mul ((image_smooth _ _).sub (image_smooth _ _))).sub
        ((Smooth.const _).mul ((image_smooth _ _).sub (image_smooth _ _))))
  refine ⟨p,fun x y z a i => ?_⟩
  have t := h (x,y,z) a (fun j => if j=i then 1 else 0)
  simpa only [turn,image_eq] using t

end
end EpsNets3D.Transversals.WordPlane
