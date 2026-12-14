module

public import EpsNetsAnalysis.Transversals.Treetop.Normal
public import EpsNetsAnalysis.Transversals.Treetop.Walk
public import EpsNetsAnalysis.Transversals.Treetop.Plane

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {T S : ℝ} {i j k : Jet}


def solutionX (T : ℝ) (i j : Jet) :=
  solP (T*cy i j) (T^2*cz i j) (T*cy j i) (T^2*cz j i)
def solutionY (T : ℝ) (i j : Jet) :=
  solQ (T*cy i j) (T^2*cz i j) (T*cy j i) (T^2*cz j i)

structure Answer (H : Gauge) (T p q : ℝ) (i j : Jet) : Prop where
  a : |p-1| ≤ H.lo 11
  b : |q-1| ≤ H.lo 11
  first : loss (p*T) (q*T^2) i j = 0
  second : loss (p*T) (q*T^2) j i = 0
  det : H.Low (discr T i j) 42

theorem Split.answer (h : Split H T u v i j) (g : wide H) :
    Answer H T (solutionX T i j) (solutionY T i j) i j := by
  have f := h.a.det_low h.b g.2
  have r := h.a.normal h.b g.2
  obtain ⟨a,b⟩ := solve f.nz
  refine ⟨r.1,r.2,?_,?_,f⟩
  · unfold loss solutionX solutionY
    linarith only [a]
  unfold loss solutionX solutionY
  linarith only [b]

def Space (H : Gauge) (T S : ℝ) := 1+T/S ≤ |1-T/S| * H.r

theorem Answer.away (h : Answer H T p q i j) (g : wide H) (t : 0 < T) (s : 0 < S)
    (d : Space H T S) {k l : Jet} (m : Split H S u v k l) :
    H.lo 84 ≤ loss (p*T) (q*T^2) k l := by
  rw [away_eq _ _ _ _ s]
  exact (H.lm (by decide : 3 ≤ 84)).trans
    (m.a.away g.2 h.a h.b (div_pos t s).le d)

theorem Split.third (h : Split H T u v i j) (g : wide H) (t : 0 < T)
    (d : H.Low (w-v) 40) (s : Split H T u w i k) :
    H.lo 84 ≤ loss (solutionX T i j*T) (solutionY T i j*T^2) i k := by
  rw [away_eq _ _ _ _ t,div_self t.ne',mul_one,one_pow,mul_one]
  exact h.a.third h.b g.2 s.a d

theorem embed (b : H.hi a ≤ G.r) : G.lo 1 ≤ H.lo a := by
  rw [lo,ho,lo]
  exact (inv_le_inv₀ G.pos (H.hp a)).mpr b

theorem Answer.plane (h : Answer H T p q i j) (d : G.Low (j.x-i.x) 1)
    (b : H.hi 84 ≤ G.r) (t : 0 < T) (e : G.Up T 1) :
    Plane G i j (normal i (p*T) (q*T^2)) := by
  have l := swapped d.nz h.first h.second
  have m : G.Low (discr T i j) 1 :=
    (embed ((H.hm (by decide : 42 ≤ 84)).trans b)).trans h.det
  refine ⟨rfl,normal_tan _ _ _,?_,?_,det_low d e t m⟩
  · rw [l,normal_tan]
  rw [normal_base d.nz,h.first,mul_zero]

theorem positive (d : G.Low (j.x-i.x) 1) (b : H.hi 84 ≤ G.r) (h : H.lo 84 ≤ loss p q i j) :
    G.lo 16 ≤ (normal i p q).pair (j.base.diff i.base) := by
  rw [normal_base d.nz]
  exact (G.lm (by decide : 1+1+1 ≤ 16)).trans (low_mul (low_square d) ((embed b).trans h))

end Bend

end
end EpsNets3D.Transversals.Treetop
