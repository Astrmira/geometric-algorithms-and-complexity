module

public import EpsNetsAnalysis.Transversals.Remaining.RecordSignal

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def Signal.pow (s : Signal) : ℕ → Signal
  | 0 => num 1 1
  | d+1 => (s.pow d).times s

def Signal.align (B n : ℕ) (s : Signal) := s.times ((seg B 1 1 1).pow (n-s.d))
def Signal.merge (a b : Signal) : Signal :=
  let m := a.m.lcm b.m
  let u := m/a.m
  let v := m/b.m
  ⟨a.d,m,u*a.p+v*b.p,u*a.n+v*b.n,u*a.r+v*b.r⟩
def Signal.plus (B : ℕ) (a b : Signal) :=
  let d := max a.d b.d
  (a.align B d).merge (b.align B d)

variable {B : ℕ} {s t : Signal} {f g : ℝ → ℝ}

theorem Signal.dpow (a : Signal) (d : ℕ) : (a.pow d).d = a.d*d := by
  induction d with
  | zero => simp [pow,num]
  | succ d ih => simp only [pow,times,ih,Nat.mul_succ]

theorem Signal.dalign {n : ℕ} (B : ℕ) (a : Signal) (p : a.d ≤ n) : (a.align B n).d = n := by
  simp only [align,times,dpow,seg,one_mul];omega

theorem Signal.Good.pow (p : Good B s f) (d : ℕ) : Good B (s.pow d) (fun x => f x ^ d) := by
  induction d with
  | zero => simpa only [Signal.pow,pow_zero,Nat.cast_one,div_one] using num_ok B 1 1 (by decide)
  | succ d ih => simp only [Signal.pow,pow_succ];exact ih.times p

theorem Signal.Good.align (p : Good B s f) (n : ℕ) : Good B (s.align B n) f := by
  have x : Good B (seg B 1 1 1) (fun _ => 1) := by
    simpa using seg_ok B 1 1 1 (by decide)
  simpa only [Signal.align,one_pow,mul_one] using p.times (x.pow (n-s.d))

theorem Signal.Good.merge (a1 : Good B s f) (b1 : Good B t g) (e : s.d = t.d) :
    Good B (s.merge t) (fun x => f x + g x) := by
  obtain ⟨h,a,b,p,n,r,v⟩ := a1
  obtain ⟨k,c,d,u,l,j,w⟩ := b1
  let m := s.m.lcm t.m
  let i := m/s.m
  let o := m/t.m
  have qi : (i:ℝ)*s.m = m := by exact_mod_cast Nat.div_mul_cancel (Nat.dvd_lcm_left s.m t.m)
  have qo : (o:ℝ)*t.m = m := by exact_mod_cast Nat.div_mul_cancel (Nat.dvd_lcm_right s.m t.m)
  refine ⟨Nat.lcm_pos h k,fun a0 => i*a a0 + o*c a0,fun a0 => i*b a0 + o*d a0,?_,?_,?_,?_⟩
  · change hom s.d _ B 1 = i*s.p + o*t.p
    rw [hom_add,hom_scale,hom_scale,p,e,u]
    simp
  · change hom s.d _ B 1 = i*s.n + o*t.n
    rw [hom_add,hom_scale,hom_scale,n,e,l]
    simp
  · change hom s.d _ 1 (1:ℕ) + hom s.d _ 1 (1:ℕ) = i*s.r + o*t.r
    simp only [hom_add,hom_scale,Nat.cast_id,← r,← j,e]
    ring
  · intro x
    change hom s.d _ x (1-x) - hom s.d _ x (1-x) = m * (f x+g x)
    rw [hom_add,hom_add,hom_scale,hom_scale,hom_scale,hom_scale]
    rw [e] at v ⊢
    linear_combination (i:ℝ) * v x + (o:ℝ) * w x + f x * qi + g x * qo

theorem Signal.Good.plus (a1 : Good B s f) (b1 : Good B t g) :
    Good B (Signal.plus B s t) (fun x => f x + g x) :=
  (a1.align (max s.d t.d)).merge (b1.align _) ((dalign _ _ (le_max_left _ _)).trans
    (dalign _ _ (le_max_right _ _)).symm)

end
end EpsNets3D.Transversals.Records
