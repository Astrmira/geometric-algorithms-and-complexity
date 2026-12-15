module

public import EpsNetsAnalysis.Transversals.Oct16.Comparisons

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

def exactZ (x : ℝ) := ∃ n : ℤ,x=n

theorem whole_head (a : 0 < R) (d : 0 < D)
    (r : exactZ R) (q : exactZ D) (m : exactZ V) (n : exactZ u) (j : Fin 3) :
    exactZ (116*D^2*R^30*head (tiny R) V ((V^2/D)^2) u j) := by
  obtain ⟨r,rfl⟩ := r
  obtain ⟨q,rfl⟩ := q
  obtain ⟨m,rfl⟩ := m
  obtain ⟨n,rfl⟩ := n
  fin_cases j
  · refine ⟨-116*q^2*r^30+29*q^2*r^10*m^2-116*r^10*m^4*n^2,?_⟩
    simp [head,tiny]
    field_simp
    ring
  · refine ⟨232*r^10*m^4*n,?_⟩
    simp [head,tiny]
    field_simp
    ring
  refine ⟨-116*r^10*m^4,?_⟩
  simp [head,tiny]
  field_simp

theorem whole_tail (a : 0 < R) (r : exactZ R) (q : exactZ D) (n : exactZ x)
    (e : Dir) (j : Fin 2) :
    exactZ (116*D^2*R^30*(tiny R * bent e (tiny R*x) j)) := by
  obtain ⟨r,rfl⟩ := r
  obtain ⟨q,rfl⟩ := q
  obtain ⟨n,rfl⟩ := n
  fin_cases j
  · refine ⟨4*q^2*r^20*l e-2*q^2*n^2*l e-4*q^2*r^10*n*Oct16.r e,?_⟩
    simp [bent,tiny,unit,rot]
    field_simp
    ring
  refine ⟨4*q^2*r^20*Oct16.r e-2*q^2*n^2*Oct16.r e+4*q^2*r^10*n*l e,?_⟩
  simp [bent,tiny,unit,rot]
  field_simp
  ring

theorem whole_ask (a : 0 < R) (r : exactZ R) (q : exactZ D) (n : exactZ x)
    (e : Dir) (j : Fin 2) :
    exactZ (116*D^2*R^30*(R^40*bent e (tiny R*x) j)) := by
  obtain ⟨z,t⟩ := whole_tail a r q n e j
  obtain ⟨v,m⟩ := r
  refine ⟨v^50*z,?_⟩
  rw [Int.cast_mul,Int.cast_pow,←m,←t]
  unfold tiny
  field_simp

theorem whole_common (a : 0 < R) (r : exactZ R) (q : exactZ D) (n : exactZ x)
    (i : Fin 3) :
    exactZ (116*D^2*R^30*(R^40*![tiny R,tiny R*x,tiny R*x^2] i)) := by
  obtain ⟨r,rfl⟩ := r
  obtain ⟨q,rfl⟩ := q
  obtain ⟨n,rfl⟩ := n
  fin_cases i
  · refine ⟨116*q^2*r^60,?_⟩
    simp [tiny]
    field_simp
  · refine ⟨116*q^2*r^60*n,?_⟩
    simp [tiny]
    field_simp
  refine ⟨116*q^2*r^60*n^2,?_⟩
  simp [tiny]
  field_simp

theorem integral_radix (k : ℕ) : exactZ (radix k) :=
  ⟨8^k,by simp [radix]⟩

theorem integral_big (b k : ℕ) : exactZ (big b k) :=
  ⟨b*8^k,by simp [big,radix]⟩

theorem integral_digit (k i : ℕ) : exactZ (digits k i) :=
  ⟨bits 8 k i,by simp [digits]⟩

end
end EpsNets3D.Transversals.Oct16
