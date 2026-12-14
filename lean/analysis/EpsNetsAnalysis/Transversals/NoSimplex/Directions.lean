module

public import EpsNetsAnalysis.Transversals.NoSimplex.Body
public import EpsNetsAnalysis.Transversals.Copies.Projected

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}

variable {x y : Space r}


abbrev Key (I : Type) := I × I × I × I × Fin 5

def gap (A : Rail I) (i j : I) := A.P i A.h-A.P j A.h

theorem gap_ne (A : Rail I) (d : i ≠ j) : gap A i j ≠ 0 :=
  sub_ne_zero.mpr (A.inject.ne d)

def chord (A : Rail I) (Z : I → Form (Aux r)) (i j : I) : Form (Space r) :=
  (gap A i j)⁻¹ • ((A.P i-A.P j).coprod (Z i-Z j))

def direction (G : Grid A n) (Z : I → Form (Aux r)) (u : Key I) : Form (Space r) :=
  chord A Z u.1 u.2.1-chord A Z u.2.2.1 u.2.2.2.1+
    (2*jump G u.2.2.2.2) • (A.v.comp (LinearMap.fst _ _ _))

theorem chord_zero (A : Rail I) (Z : I → Form (Aux r)) (i j : I) :
    chord A Z i j (origin r)=0 := by
  simp [chord,origin,A.unit i,A.unit j]

theorem direction_zero (G : Grid A n) (Z : I → Form (Aux r)) (u : Key I) :
    direction G Z u (origin r)=0 := by
  rw [direction,LinearMap.add_apply,LinearMap.sub_apply,chord_zero,chord_zero]
  simp [origin,A.v0]

theorem chord_eval (G : Grid A n) (Z : I → Form (Aux r)) (l : Fin n)
    (x : Space r) (e : i ≠ j) :
    (body G Z (l,i) x-body G Z (l,j) x)/gap A i j =
      chord A Z i j x+2*centers G.D l*A.v x.1 := by
  have g := gap_ne A e
  simp only [eval_body,Grid.Q,shifted_eval,chord,LinearMap.smul_apply,smul_eq_mul,
    LinearMap.coprod_apply,LinearMap.sub_apply]
  field_simp
  unfold gap
  ring

theorem direction_eval {p q : I} {t : Fin 5} (G : Grid A n) (Z : I → Form (Aux r))
    (x : Space r) (a : i ≠ j) (b : p ≠ q)
    (g : centers G.D l-centers G.D m=jump G t) :
    direction G Z (i,j,p,q,t) x =
      (body G Z (l,i) x-body G Z (l,j) x)/gap A i j-
      (body G Z (m,p) x-body G Z (m,q) x)/gap A p q := by
  rw [chord_eval G Z l x a,chord_eval G Z m x b]
  change chord A Z i j x-chord A Z p q x+2*jump G t*A.v x.1=_
  rw [← g]
  ring

end
end EpsNets3D.Transversals.NoSimplex
