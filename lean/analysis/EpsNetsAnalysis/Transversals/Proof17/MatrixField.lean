module

public import EpsNetsAnalysis.Transversals.Proof17.SeparateWords

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} {d : ℕ}

abbrev Ground (d : ℕ) (A : Type) := Frac (Option (Fin d)) A

def generic (d : ℕ) (A : Type) (i : Fin d) (a : A) : Ground d A :=
  entry (some i) (some a)

def extra (d : ℕ) (A : Type) (a : A) : Ground d A :=
  entry none (some a)

def anchor (d : ℕ) (A : Type) (i : Fin d) : Ground d A :=
  entry (some i) none

theorem generic_fresh [Fintype A] (d : ℕ) : Fresh (generic d A) (extra d A) := by
  intro c z a f
  let e := Equiv.piOptionEquivProd (α:=Fin d) (β:=fun _ => A)
  let p (u : Option (Fin d) → A) := (∏ i, entry i (some (u i))) * (c (e u).1 (e u).2)^2
  let q (v : A × (Fin d → A)) := (extra d A v.1 * weight (generic d A) v.2) * (c v.1 v.2)^2
  have s : ∑ u, p u = 0 := by
    rw [Fintype.sum_equiv e p q (fun x => by unfold p; rw [Fintype.prod_option];rfl),
      Fintype.sum_prod_type]
    exact z
  have r := independent_words (fun u => c (e u).1 (e u).2) s (e.symm (a,f))
  rw [e.apply_symm_apply] at r
  exact r

def mat (f : Fin d → Option A) : Matrix (Fin d) (Fin d) (Ground d A) :=
  Matrix.of fun i j => entry (some i) (f j)

theorem mat_unit {f : Fin d → Option A} (h : Function.Injective f) : IsUnit (mat f) := by
  let T : Matrix (Fin d) (Fin d) (Polys (Option (Fin d)) A) :=
    Matrix.of fun i j => MvPolynomial.X (some i,f j)
  let w : Option (Fin d) × Option A → ZMod 2 :=
    fun u => u.1.elim 0 (fun i => if f i = u.2 then 1 else 0)
  have l : (MvPolynomial.eval w).mapMatrix T = 1 := by
    ext i j
    rw [Matrix.one_apply]
    change MvPolynomial.eval w (MvPolynomial.X (some i,f j)) = _
    rw [MvPolynomial.eval_X]
    simp [w,h.eq_iff]
  have t : T.det ≠ 0 := by
    intro u
    have n := congrArg (MvPolynomial.eval w) u
    rw [RingHom.map_det,l,Matrix.det_one,map_zero] at n
    exact one_ne_zero n
  rw [Matrix.isUnit_iff_isUnit_det,isUnit_iff_ne_zero]
  let a := algebraMap (Polys (Option (Fin d)) A) (Ground d A)
  change (a.mapMatrix T).det ≠ 0
  rw [← RingHom.map_det]
  exact mt IsFractionRing.to_map_eq_zero_iff.mp t

end
end EpsNets3D.Transversals.Records.Stair
