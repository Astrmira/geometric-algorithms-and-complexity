module

public import EpsNetsAnalysis.Transversals.Remaining.RecordHom

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

-- 以基数 B 把两个非负齐次多项式的系数分别存入自然数。
structure Signal where
  d : ℕ
  m : ℕ
  p : ℕ
  n : ℕ
  r : ℕ

def Signal.Good (B : ℕ) (s : Signal) (f : ℝ → ℝ) :=
  0 < s.m ∧ ∃ a b : Coef,
    hom s.d a B 1 = s.p ∧ hom s.d b B 1 = s.n ∧
    hom s.d a 1 (1:ℕ) + hom s.d b 1 (1:ℕ) = s.r ∧
    ∀ x : ℝ, hom s.d a x (1-x) - hom s.d b x (1-x) = s.m * f x

def Signal.num (a m : ℕ) : Signal := ⟨0,m,a,0,a⟩
def Signal.seg (B a b m : ℕ) : Signal := ⟨1,m,a+b*B,0,a+b⟩
def Signal.minus (s : Signal) : Signal := ⟨s.d,s.m,s.n,s.p,s.r⟩
def Signal.times (s t : Signal) : Signal :=
  ⟨s.d+t.d,s.m*t.m,s.p*t.p+s.n*t.n,s.p*t.n+s.n*t.p,s.r*t.r⟩

variable {B : ℕ} {s t : Signal} {f g : ℝ → ℝ}

theorem Signal.num_ok (B a m : ℕ) (z : 0 < m) :
    Good B (num a m) (fun _ => (a:ℝ)/m) := by
  have h : 0 < (m:ℝ) := by exact_mod_cast z
  refine ⟨z,fun _ => a,fun _ => 0,?_,?_,?_,?_⟩
  · simp [num,hom_c]
  · simp [num,hom_c]
  · simp [num,hom_c]
  · intro x;simp [num,hom_c];field_simp

theorem Signal.seg_ok (B a b m : ℕ) (z : 0 < m) :
    Good B (seg B a b m) (fun x => ((a:ℝ)*(1-x)+b*x)/m) := by
  have h : 0 < (m:ℝ) := by exact_mod_cast z
  refine ⟨z,edge a b,fun _ => 0,?_,?_,?_,?_⟩
  · simp [seg,hom_edge]
  · simp [seg,hom_zero]
  · simp [seg,hom_zero,hom_edge]
  · intro x;simp [seg,hom_edge,hom_zero];field_simp

theorem Signal.Good.minus (s1 : Good B s f) :
    Good B s.minus (fun x => -f x) := by
  obtain ⟨h,a,b,p,n,r,v⟩ := s1
  refine ⟨h,b,a,n,p,(add_comm _ _).trans r,fun x => ?_⟩
  simp only [Signal.minus,mul_neg,← v,neg_sub]

theorem Signal.Good.times (a1 : Good B s f) (b1 : Good B t g) :
    Good B (s.times t) (fun x => f x * g x) := by
  obtain ⟨h,a,b,p,n,r,v⟩ := a1
  obtain ⟨k,c,d,u,l,e,w⟩ := b1
  refine ⟨mul_pos h k,
    fun i => conv s.d t.d a c i + conv s.d t.d b d i,
    fun i => conv s.d t.d a d i + conv s.d t.d b c i,?_,?_,?_,?_⟩
  · simp only [Signal.times,hom_add,hom_mul,p,n,u,l]
  · simp only [Signal.times,hom_add,hom_mul,p,n,u,l]
  · simp only [Signal.times,hom_add,hom_mul,← r,← e]
    ring
  · intro x
    simp only [Signal.times,hom_add,hom_mul,Nat.cast_mul]
    rw [mul_mul_mul_comm (s.m:ℝ) (t.m:ℝ),← v,← w]
    ring

end
end EpsNets3D.Transversals.Records
